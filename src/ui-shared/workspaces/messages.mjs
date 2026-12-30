import { esc, formatDateTime } from '../format.mjs';
import { icon } from '../icons.mjs';

function fmtBytes(bytes) {
  const n = Number(bytes || 0);
  if (n >= 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  if (n >= 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${n} B`;
}

function renderClientSubTab({ state, status, canEmbedElement }) {
  const online = Boolean(status?.online);
  const elementReady = Boolean(status?.elementInstalled);
  const publicElementUrl = status?.elementUrl || '/element/';

  if (!canEmbedElement) {
    return `
      <section class="mono-band">
        <div class="band-header">
          <span class="band-kicker">${icon('message', { size: 14 })} ELEMENT WEB // PRIVATE MATRIX CLIENT</span>
          <span class="tag ${online ? 'tag-ok' : 'tag-danger'}">${online ? 'HOMESERVER ONLINE' : 'OFFLINE'}</span>
        </div>
        <div class="track-block" style="border-left:2px solid var(--blue);">
          <div class="stream-title">Open POLARIS // Element in your browser or phone PWA</div>
          <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);">
            The Antigravity side pane blocks embedded WebAssembly chat iframes. Open the live tailnet web client directly (E2EE, device verification, encrypted files, and POLARIS Obsidian theme preconfigured):
          </div>
          <div class="hud-line"><span>Element Web URL</span><strong class="mono" style="color:var(--blue);">${esc(publicElementUrl)}</strong></div>
          <div class="hud-line"><span>Matrix Homeserver</span><strong class="mono">${esc(status?.publicUrl || 'https://polaris-server.tail4490fc.ts.net')}</strong></div>
          <div class="hud-line"><span>User ID</span><strong class="mono">@rawen:${esc(status?.serverName || 'polaris-server.tail4490fc.ts.net')}</strong></div>
        </div>
      </section>
    `;
  }

  if (!elementReady) {
    return `
      <section class="mono-band">
        <div class="empty-hairline">
          Element Web bundle is not installed on this host yet. Check <strong>B // Security &amp; Setup</strong> for homeserver status.
        </div>
      </section>
    `;
  }

  const expanded = Boolean(state.messagesExpanded);
  const bots = status?.bots;
  const targetRoomHash = state.messagesRoomId
    ? `#/room/${encodeURIComponent(state.messagesRoomId)}`
    : '';

  return `
    <div class="messages-client-shell ${expanded ? 'is-expanded' : ''}">
      <div class="messages-toolbar">
        <div class="stream-actions">
          <span class="tag ${online ? 'tag-ok' : 'tag-danger'}">${online ? `${esc(status?.serverSoftware || 'Matrix')} ONLINE` : 'HOMESERVER OFFLINE'}</span>
          <span class="tag tag-info">E2EE DEFAULT</span>
          ${
            bots?.configured
              ? `<button class="btn btn-sm btn-blue" data-action="messages-open-room" data-room="${esc(bots.alie?.roomId || '')}" title="Open ALIE room in Element">✦ ALIE</button>
                 <button class="btn btn-sm btn-crimson" data-action="messages-open-room" data-room="${esc(bots.jaha?.roomId || '')}" title="Open JAHA room in Element">⚙ JAHA</button>`
              : `<span class="tag">TAILNET ONLY</span>`
          }
          ${state.matrixUnreadCount > 0 ? `<span class="tag tag-crimson">${state.matrixUnreadCount} UNREAD</span>` : ''}
        </div>
        <div class="stream-actions">
          <button class="btn btn-sm btn-ghost" data-action="messages-toggle-expand" title="Toggle focus height">
            ${expanded ? 'Compact View' : 'Focus Height'}
          </button>
          <button class="btn btn-sm btn-blue" data-action="messages-reload-frame" title="Reload Element client">
            ${icon('sync', { size: 12 })} Reload
          </button>
          <a class="btn btn-sm btn-primary" href="/element/${targetRoomHash}" target="_blank" rel="noopener noreferrer">
            Fullscreen &nearr;
          </a>
        </div>
      </div>

      <div class="messages-frame-wrap">
        <iframe
          id="polaris-element-frame"
          class="messages-iframe"
          src="/element/${targetRoomHash}"
          title="POLARIS Element Matrix Client"
          allow="clipboard-read; clipboard-write; notifications"
        ></iframe>
      </div>
    </div>
  `;
}

function renderSecuritySetupSubTab({ state, status }) {
  const s = status || {};
  const backups = s.backups || [];

  return `
    <div class="mono-split">
      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker">${icon('shield', { size: 14 })} HOMESERVER HEALTH &amp; SECURITY POSTURE</span>
          <button class="btn btn-sm btn-blue" data-action="refresh">${icon('sync', { size: 12 })} Check</button>
        </div>

        <div class="track-block" style="border-left:2px solid ${s.online ? 'var(--ok)' : 'var(--crimson)'};">
          <div class="hud-line"><span>Status</span><span class="tag ${s.online ? 'tag-ok' : 'tag-danger'}">${s.online ? 'ONLINE' : `OFFLINE (${esc(s.error || 'unreachable')})`}</span></div>
          <div class="hud-line"><span>Homeserver Engine</span><strong class="mono">${esc(s.serverSoftware || 'Tuwunel')}</strong></div>
          <div class="hud-line"><span>Matrix Spec</span><strong class="mono">${esc(s.latestMatrixVersion || '—')}</strong></div>
          <div class="hud-line"><span>Element Web Client</span><strong class="mono">${s.elementInstalled ? `v${esc(s.elementVersion || 'installed')}` : 'Not installed'}</strong></div>
          <div class="hud-line"><span>E2EE Default (Private/Group)</span><span class="tag ${s.e2eeDefault === 'invite' || s.e2eeDefault === 'all' ? 'tag-ok' : 'tag-warn'}">${esc(s.e2eeDefault || 'invite')}</span></div>
          <div class="hud-line"><span>Cross-Signing &amp; Key Recovery</span><span class="tag ${s.supportsCrossSigning ? 'tag-ok' : 'tag-warn'}">${s.supportsCrossSigning ? 'SUPPORTED' : 'UNKNOWN'}</span></div>
          <div class="hud-line"><span>Sliding Sync (Element X iOS)</span><span class="tag ${s.supportsSlidingSync ? 'tag-ok' : 'tag-warn'}">${s.supportsSlidingSync ? 'SUPPORTED (MSC3575)' : 'STANDARD SYNC'}</span></div>
          <div class="hud-line"><span>Open Registration</span><span class="tag ${s.registrationEnabled === false ? 'tag-ok' : 'tag-danger'}">${s.registrationEnabled === false ? 'CLOSED (403)' : s.registrationEnabled === true ? 'TOKEN-GATED' : 'UNKNOWN'}</span></div>
          <div class="hud-line"><span>Federation</span><span class="tag ${s.federationEnabled === false ? 'tag-info' : 'tag-warn'}">${s.federationEnabled === false ? 'DISABLED (PRIVATE TAILNET)' : s.federationEnabled === true ? 'ENABLED' : 'UNKNOWN'}</span></div>
          <div class="hud-line"><span>ALIE &amp; JAHA Matrix Bridge</span><span class="tag ${s.bots?.running ? 'tag-ok' : s.bots?.configured ? 'tag-warn' : ''}">${s.bots?.running ? 'ACTIVE (@alie + @jaha)' : s.bots?.configured ? 'CONFIGURED' : 'NOT CONFIGURED'}</span></div>
        </div>

        <div class="band-header">
          <span class="band-kicker is-crimson">${icon('backup', { size: 14 })} MATRIX BACKUPS (${s.backupCount || 0})</span>
          <button class="btn btn-sm btn-primary" data-action="matrix-backup" ${state.matrixBackingUp ? 'disabled' : ''}>
            ${icon('backup', { size: 12 })} ${state.matrixBackingUp ? 'Backing up...' : 'Create Matrix Backup'}
          </button>
        </div>

        ${
          backups.length === 0
            ? `<div class="empty-hairline">No Matrix backup archives found yet. Click <strong>Create Matrix Backup</strong> to snapshot RocksDB + config.</div>`
            : `<div class="stream-list">
                ${backups
                  .map(
                    (b) => `
                  <div class="stream-row">
                    <div class="stream-main">
                      <div class="stream-title mono">${esc(b.name)}</div>
                      <div class="stream-sub"><span>${fmtBytes(b.sizeBytes)}</span><span>${esc(formatDateTime(b.createdAt))}</span></div>
                    </div>
                  </div>`,
                  )
                  .join('')}
              </div>`
        }
      </section>

      <section class="mono-col">
        <div class="band-header">
          <span class="band-kicker">${icon('server', { size: 14 })} MULTI-DEVICE CONNECTION GUIDE</span>
        </div>

        <div class="track-block">
          <div class="band-meta">HOMESERVER ADDRESS (TAILSCALE HTTPS ONLY)</div>
          <div class="hud-line"><span>Server URL</span><strong class="mono" style="color:var(--blue);">${esc(s.publicUrl || 'https://polaris-server.tail4490fc.ts.net')}</strong></div>
          <div class="hud-line"><span>Admin Matrix ID</span><strong class="mono">@rawen:${esc(s.serverName || 'polaris-server.tail4490fc.ts.net')}</strong></div>
          <div class="band-meta" style="font-family:var(--font-sans);color:var(--silver);margin-top:4px;">
            Connect via <strong>POLARIS → 06 Messages</strong> (PC / Laptop / iPhone PWA), <strong>Element Desktop</strong>, or <strong>Element X / Element iOS</strong> while connected to Tailscale.
          </div>
        </div>

        <div class="track-block" style="border-left:2px solid var(--blue);">
          <div class="band-kicker" style="font-size:10.5px;">E2EE VERIFICATION &amp; KEY RECOVERY (DO THIS ON FIRST LOGIN)</div>
          <ol style="margin:6px 0 0;padding-left:18px;color:var(--silver);display:flex;flex-direction:column;gap:5px;">
            <li>Sign in inside <strong>A // Element Client</strong> using your admin credentials stored on <code>polaris-server</code> (<code>~/.config/polaris-matrix/initial-credentials.txt</code>), then change your password in <strong>Settings &rarr; General</strong>.</li>
            <li>Go to <strong>Settings &rarr; Security &amp; Privacy &rarr; Secure Backup</strong> and enable <strong>Key Backup</strong>. Save your generated <strong>Security Key</strong> offline (e.g., password manager or paper).</li>
            <li>When signing in on a second device (iPhone / school laptop), verify via <strong>Emoji / QR code</strong> or enter your Security Key to decrypt message history.</li>
          </ol>
        </div>

        <div class="track-block" style="border-left:2px solid var(--crimson);">
          <div class="band-kicker is-crimson" style="font-size:10.5px;">PRIVACY BOUNDARIES &amp; FEDERATION TRADE-OFF</div>
          <ul style="margin:6px 0 0;padding-left:18px;color:var(--silver);display:flex;flex-direction:column;gap:5px;">
            <li><strong>Private tailnet only:</strong> Federation is disabled. You can chat privately with accounts you create on <code>${esc(s.serverName || 'polaris-server.tail4490fc.ts.net')}</code> (your own devices + trusted tailnet/invited accounts). You cannot message external <code>@user:matrix.org</code> users unless you later add a public domain and enable federation.</li>
            <li><strong>What E2EE hides vs. metadata:</strong> Message bodies, reactions, and media attachments in encrypted rooms are end-to-end encrypted. The homeserver still sees room membership, timestamps, room IDs, and tailnet IP addresses.</li>
          </ul>
        </div>
      </section>
    </div>
  `;
}

export function renderMessagesWorkspace({ state, bridge }) {
  const status = state.matrixStatus;
  const sub = state.messagesSubTab || 'client';
  const canEmbedElement = Boolean(bridge.canEmbedElement);

  const tabs = [
    { id: 'client', label: 'A // Element Client' },
    { id: 'security', label: 'B // Security, Devices & Backups' },
  ];

  const body =
    sub === 'security'
      ? renderSecuritySetupSubTab({ state, status })
      : renderClientSubTab({ state, status, canEmbedElement });

  return `
    <div class="monolith-page ${sub === 'client' && canEmbedElement ? 'is-messages-full' : ''}">
      <div class="sub-strip">
        <div class="sub-tabs" role="tablist">
          ${tabs
            .map(
              (t) =>
                `<button class="sub-tab ${sub === t.id ? 'active' : ''}" data-action="messages-subtab" data-sub="${t.id}">${esc(t.label)}</button>`,
            )
            .join('')}
        </div>
        <span class="band-meta">POLARIS // ELEMENT MATRIX (E2EE · TAILNET)</span>
      </div>

      ${body}
    </div>
  `;
}
