import {
  esc,
  formatDateTime,
  formatGiB,
  formatUptime,
  renderTelemetryMeter,
  tagClassForLevel,
} from '../format.mjs';
import { icon } from '../icons.mjs';

export function renderTelemetryWorkspace({ state, bridge }) {
  const s = state.syncStatus;
  if (!s) return `<div class="mono-band"><div class="empty-hairline">Loading system telemetry...</div></div>`;

  const v = state.serverVitals;
  const st = state.syncthingInfo?.syncthing || null;
  const drop = state.syncthingInfo?.drop || null;

  const memPct = v && v.memory.totalBytes > 0 ? Math.round((v.memory.usedBytes / v.memory.totalBytes) * 100) : 0;
  const diskPct = v?.disk?.totalBytes ? Math.round((v.disk.usedBytes / v.disk.totalBytes) * 100) : 0;
  const svcTag = (val) =>
    `<span class="tag ${val === 'active' ? 'tag-ok' : val === 'n/a' ? '' : 'tag-danger'}">${esc(val)}</span>`;

  return `
    <div class="monolith-page">
      <div class="mono-split even" style="border-bottom:1px solid var(--line);">
        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${icon('shield', { size: 14 })} 04.A // SIGNAL &amp; TIMETABLE SECRET</span>
            <span class="tag ${s.timetableSecret?.configured ? 'tag-ok' : 'tag-warn'}">${s.timetableSecret?.configured ? 'Configured' : 'Unconfigured'}</span>
          </div>
          <canvas id="telemetryWaveform" class="waveform-canvas" aria-hidden="true"></canvas>
          <div class="band-meta" style="font-family:var(--font-sans);">
            Stored strictly in owner-only <code>secrets.json</code> (excluded from Git, backups, and LLM prompts).
            ${s.timetableSecret?.maskedUrl ? `<div class="mono" style="margin-top:6px;color:var(--text);word-break:break-all;">${esc(s.timetableSecret.maskedUrl)}</div>` : ''}
          </div>
          <div class="form-row">
            <input id="secret-ical-url" class="grow" type="password" placeholder="Update Windesheim HTTPS iCal URL..." />
            <button class="btn btn-primary" data-action="save-ical-url">Save Secret</button>
          </div>
          <div class="form-row">
            <button class="btn btn-blue" data-action="sync-timetable" ${state.syncing ? 'disabled' : ''}>${icon('sync', { size: 12 })} Sync Timetable</button>
            <button class="btn" data-action="scan-school">${icon('file', { size: 12 })} Scan School Docs</button>
            ${bridge.canLogout ? `<button class="btn btn-danger" data-action="logout">${icon('logout', { size: 12 })} Sign Out</button>` : ''}
          </div>
        </section>

        <section class="mono-col">
          <div class="band-header">
            <span class="band-kicker">${icon('backup', { size: 14 })} 04.B // VERIFIED BACKUPS &amp; SNAPSHOTS</span>
            <span class="band-meta">${(s.backups || []).length} RETAINED</span>
          </div>
          <div class="band-meta" style="font-family:var(--font-sans);">
            Online SQLite snapshots pass <code>PRAGMA integrity_check</code> and strictly exclude <code>secrets.json</code>.
          </div>
          <div class="form-row">
            <button class="btn btn-primary" data-action="create-backup">${icon('backup', { size: 12 })} Create Backup</button>
            <button class="btn btn-blue" data-action="export-snapshot">${icon('export', { size: 12 })} Export JSON + MD</button>
          </div>
          <div class="stream-list">
            ${
              (s.backups || []).length === 0
                ? `<div class="empty-hairline">No backups created yet.</div>`
                : s.backups
                    .slice(0, 5)
                    .map(
                      (b) => `
                <div class="stream-row">
                  <div class="stream-main">
                    <div class="stream-title mono" style="font-size:11.5px;">${esc(b.filename)}</div>
                    <div class="stream-sub"><span>${(b.sizeBytes / 1024).toFixed(1)} KB</span><span class="mono">${esc(formatDateTime(b.createdAt))}</span></div>
                  </div>
                  <span class="tag tag-ok">Verified</span>
                </div>`,
                    )
                    .join('')
            }
          </div>
        </section>
      </div>

      ${
        v
          ? `
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${icon('server', { size: 14 })} 04.C // LIVE FLEET VITALS (${esc(v.hostname)})</span>
          <div class="stream-actions">
            <span class="band-meta">${esc(v.osName)} &middot; NODE ${esc(v.nodeVersion)} &middot; UP ${esc(formatUptime(v.uptimeSeconds))}</span>
            <button class="btn btn-sm" data-action="refresh">${icon('sync', { size: 11 })} Refresh</button>
          </div>
        </div>
        <div class="vitals-grid">
          <div class="vitals-card">
            <div class="hud-line" style="border-top:none;padding-top:0;">
              <span>Memory Allocation</span>
              <strong class="mono">${formatGiB(v.memory.usedBytes)} / ${formatGiB(v.memory.totalBytes)} GiB (${memPct}%)</strong>
            </div>
            ${renderTelemetryMeter(memPct)}
            ${
              v.disk
                ? `
            <div class="hud-line" style="margin-top:6px;">
              <span>Storage (Data Volume)</span>
              <strong class="mono">${formatGiB(v.disk.freeBytes)} GiB free / ${formatGiB(v.disk.totalBytes)} GiB (${diskPct}%)</strong>
            </div>
            ${renderTelemetryMeter(diskPct)}`
                : ''
            }
            <div class="hud-line" style="margin-top:6px;">
              <span>CPU Load (1m / 5m / 15m)</span>
              <strong class="mono">${v.loadAvg.join(' / ')} (${v.cpuCount} threads)</strong>
            </div>
          </div>

          <div class="vitals-card">
            <div class="band-meta">SYSTEMD SERVICE HEALTH</div>
            ${
              v.services
                ? `
            <div class="hud-line"><span>polaris-web.service</span>${svcTag(v.services.polarisWeb)}</div>
            <div class="hud-line"><span>polaris-matrix.service</span>${svcTag(v.services.polarisMatrix || 'n/a')}</div>
            <div class="hud-line"><span>syncthing.service</span>${svcTag(v.services.syncthing)}</div>
            <div class="hud-line"><span>antigravity-cli-daemon</span>${svcTag(v.services.alieDaemon)}</div>`
                : `<div class="hud-line"><span>Linux systemd unit checks</span><span class="band-meta">Reported when running on Debian server host</span></div>`
            }
            ${
              state.matrixStatus
                ? `<div class="hud-line"><span>Matrix Homeserver</span><span class="tag ${state.matrixStatus.online ? 'tag-ok' : 'tag-danger'}">${state.matrixStatus.online ? esc(state.matrixStatus.serverSoftware || 'ONLINE') : 'OFFLINE'}</span></div>`
                : ''
            }
            <div class="hud-line"><span>Captured</span><span class="mono">${esc(formatDateTime(v.capturedAt))}</span></div>
          </div>
        </div>

        <div class="role-split">
          <div class="role-badge-card">
            <div class="band-kicker" style="font-size:10px;">ALIE // PERSONAL INTELLIGENCE</div>
            <div class="band-meta" style="font-family:var(--font-sans);">Windesheim HBO-ICT, Study Dojo, Python self-study, project decisions &amp; Knowledge Vault (read/write POLARIS SQLite).</div>
          </div>
          <div class="role-badge-card is-jaha">
            <div class="band-kicker is-crimson" style="font-size:10px;">JAHA // INFRASTRUCTURE OPS (ISOLATED)</div>
            <div class="band-meta" style="font-family:var(--font-sans);">Debian host, Tailscale, SSH, Syncthing &amp; systemd administration in <code>~/jaha/</code>. Telemetry here is read-only.</div>
          </div>
        </div>
      </section>`
          : ''
      }

      ${
        state.syncthingInfo
          ? `
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${icon('export', { size: 14 })} 04.D // SYNCTHING DROP (${(drop?.files || []).length} FILES)</span>
          <span class="band-meta mono">${esc(drop?.dropDir || 'POLARIS-Drop')}</span>
        </div>
        ${
          st?.configured && st?.reachable
            ? `<div class="form-row">${(st.peers || [])
                .map(
                  (p) =>
                    `<span class="tag ${p.connected ? 'tag-ok' : 'tag-warn'}">${esc(p.name)}: ${p.connected ? 'ONLINE' : 'OFFLINE'}</span>`,
                )
                .join('') || '<span class="band-meta">No peers paired yet.</span>'}</div>`
            : `<div class="band-meta" style="font-family:var(--font-sans);">Use <code>polaris_transfer_file</code> on your desktop to safely copy documents into <code>POLARIS-Drop</code> for Syncthing transfer.</div>`
        }
        <div class="stream-list">
          ${
            (drop?.files || []).length === 0
              ? `<div class="empty-hairline">No files staged in POLARIS-Drop right now.</div>`
              : drop.files
                  .map(
                    (f) => `
                <div class="stream-row">
                  <div class="stream-main">
                    <div class="stream-title mono" style="font-size:11.5px;">${esc(f.relPath)}</div>
                    <div class="stream-sub"><span>${(f.sizeBytes / 1024).toFixed(1)} KB</span><span class="mono">${esc(formatDateTime(f.modifiedAt))}</span></div>
                  </div>
                  <span class="tag tag-info">Staged</span>
                </div>`,
                  )
                  .join('')
          }
        </div>
      </section>`
          : ''
      }

      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${icon('sync', { size: 14 })} 04.E // SYNCHRONIZATION AUDIT LEDGER</span>
          <span class="band-meta">${(s.recentRuns || []).length} RECORDED RUNS</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Source</th><th>Status</th><th>Delta (+ / ~ / -)</th><th>Finished</th><th>Detail</th></tr></thead>
            <tbody>
              ${
                (s.recentRuns || []).length === 0
                  ? `<tr><td colspan="5"><div class="empty-hairline">No synchronization runs logged yet.</div></td></tr>`
                  : s.recentRuns
                      .map(
                        (r) => `
                  <tr>
                    <td class="mono"><strong>${esc(r.source)}</strong></td>
                    <td><span class="tag ${tagClassForLevel(r.status)}">${esc(r.status)}</span></td>
                    <td class="mono">+${r.addedCount} / ~${r.updatedCount} / -${r.removedCount}</td>
                    <td class="mono">${esc(formatDateTime(r.finishedAt))}</td>
                    <td style="color:var(--silver);">${esc(r.errorMessage || (r.httpStatus ? `HTTP ${r.httpStatus}` : 'OK'))}</td>
                  </tr>`,
                      )
                      .join('')
              }
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}
