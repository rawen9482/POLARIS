import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { getSafeFileResponseHeaders, resolveSchoolDocFile } from '../src/core/school-file-serve.mjs';
import { scanSchoolDocuments } from '../src/core/school-indexer.mjs';
import { createPolarisWebServer } from '../src/web/server.mjs';

test('resolveSchoolDocFile enforces root confinement, blocks traversal/secrets, and maps cross-OS rel_path', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-file-serve-'));
  const schoolRoot = path.join(dir, 'Brightspace Mirror');
  const outsideDir = path.join(dir, 'outside');
  fs.mkdirSync(path.join(schoolRoot, 'Week 1'), { recursive: true });
  fs.mkdirSync(outsideDir, { recursive: true });

  const pdfPath = path.join(schoolRoot, 'Week 1', 'Les 3.1.pdf');
  fs.writeFileSync(pdfPath, '%PDF-1.4 sample', 'utf8');
  fs.writeFileSync(path.join(schoolRoot, 'secrets.json'), '{"secret":"nope"}', 'utf8');
  fs.writeFileSync(path.join(schoolRoot, 'polaris.db'), 'sqlite', 'utf8');
  fs.writeFileSync(path.join(outsideDir, 'escape.txt'), 'escape', 'utf8');

  try {
    const roots = [{ name: 'Brightspace Mirror', path: schoolRoot }];

    // Cross-OS: Windows abs_path doesn't exist, rel_path resolves cleanly inside Linux/host root
    const ok = resolveSchoolDocFile(
      {
        root_name: 'Brightspace Mirror',
        rel_path: 'Week 1\\Les 3.1.pdf',
        abs_path: 'C:\\Users\\salam\\Documents\\Ai engineering\\School\\Brightspace Mirror\\Week 1\\Les 3.1.pdf',
      },
      { schoolRoots: roots },
    );
    assert.equal(ok.ok, true);
    assert.equal(ok.filename, 'Les 3.1.pdf');
    assert.equal(ok.filePath, fs.realpathSync(pdfPath));

    // Path traversal blocked
    const trav = resolveSchoolDocFile(
      { root_name: 'Brightspace Mirror', rel_path: '../outside/escape.txt', abs_path: '' },
      { schoolRoots: roots },
    );
    assert.equal(trav.ok, false);
    assert.equal(trav.status, 403);

    // Blocked secret & DB filenames
    const sec = resolveSchoolDocFile(
      { root_name: 'Brightspace Mirror', rel_path: 'secrets.json', abs_path: '' },
      { schoolRoots: roots },
    );
    assert.equal(sec.ok, false);
    assert.equal(sec.status, 403);

    const dbBlock = resolveSchoolDocFile(
      { root_name: 'Brightspace Mirror', rel_path: 'polaris.db', abs_path: '' },
      { schoolRoots: roots },
    );
    assert.equal(dbBlock.ok, false);
    assert.equal(dbBlock.status, 403);

    // Safe headers: PDF inline, HTML forced attachment + sandbox CSP
    const pdfHeaders = getSafeFileResponseHeaders('Les 3.1.pdf', 15);
    assert.equal(pdfHeaders['Content-Type'], 'application/pdf');
    assert.match(pdfHeaders['Content-Disposition'], /^inline;/);
    assert.equal(pdfHeaders['X-Content-Type-Options'], 'nosniff');

    const htmlHeaders = getSafeFileResponseHeaders('Datapuntenoverzicht.html', 100);
    assert.match(htmlHeaders['Content-Disposition'], /^attachment;/);
    assert.equal(htmlHeaders['Content-Security-Policy'], "sandbox; default-src 'none'");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('GET /api/school/docs/:id/file streams authenticated files and sandboxes HTML', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'polaris-file-web-'));
  const schoolRoot = path.join(dir, 'Brightspace Mirror');
  fs.mkdirSync(schoolRoot, { recursive: true });
  fs.writeFileSync(path.join(schoolRoot, 'reader.pdf'), '%PDF-1.4 hello mobile', 'utf8');
  fs.writeFileSync(path.join(schoolRoot, 'page.html'), '<script>alert(1)</script>', 'utf8');

  const token = 'school-file-stream-token-1234567890';
  const srv = createPolarisWebServer({
    dataDir: dir,
    schoolRoots: [{ name: 'Brightspace Mirror', path: schoolRoot }],
    host: '127.0.0.1',
    port: 0,
    apiToken: token,
    memoryDb: true,
  });

  scanSchoolDocuments(srv.db, { roots: [{ name: 'Brightspace Mirror', path: schoolRoot }] });
  const docs = srv.db.prepare('SELECT id, filename FROM school_documents ORDER BY filename').all();
  const htmlDoc = docs.find((d) => d.filename === 'page.html');
  const pdfDoc = docs.find((d) => d.filename === 'reader.pdf');

  const info = await srv.start();
  const base = `http://${info.host}:${info.port}`;

  try {
    // Unauthenticated request rejected
    const unauth = await fetch(`${base}/api/school/docs/${pdfDoc.id}/file`);
    assert.equal(unauth.status, 401);

    // Authenticated PDF streams inline
    const pdfResp = await fetch(`${base}/api/school/docs/${pdfDoc.id}/file`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(pdfResp.status, 200);
    assert.equal(pdfResp.headers.get('content-type'), 'application/pdf');
    assert.match(pdfResp.headers.get('content-disposition'), /^inline;/);
    assert.equal(await pdfResp.text(), '%PDF-1.4 hello mobile');

    // Authenticated HTML forced attachment + sandboxed CSP
    const htmlResp = await fetch(`${base}/api/school/docs/${htmlDoc.id}/file`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(htmlResp.status, 200);
    assert.match(htmlResp.headers.get('content-disposition'), /^attachment;/);
    assert.equal(htmlResp.headers.get('content-security-policy'), "sandbox; default-src 'none'");

    // Unknown ID returns 404
    const missing = await fetch(`${base}/api/school/docs/999999/file`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(missing.status, 404);
  } finally {
    await srv.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
