# POLARIS // Element & Matrix Operations Guide

## 1. Architecture Overview

POLARIS runs a self-hosted, private-tailnet Matrix messaging stack on `polaris-server` (Debian 13 *trixie*, headless `systemd --user` with `Linger=yes`):

```text
[PC / School Laptop / iPhone]  ──(Tailscale HTTPS :443)──►  polaris-web.service (127.0.0.1:4310)
                                                              ├── /              → POLARIS Command Center (06 Messages)
                                                              ├── /element/      → Official Element Web v1.12.38 (POLARIS Obsidian theme)
                                                              ├── /.well-known/matrix/client → Matrix server discovery
                                                              └── /_matrix/*     → Reverse proxy → polaris-matrix.service (Tuwunel v2.1.1 @ 127.0.0.1:6167)
```

- **Homeserver:** Official **Tuwunel v2.1.1** (`matrix-construct/tuwunel`, Rust + embedded RocksDB, ~54 MiB RAM idle).
- **Web Client:** Official **Element Web v1.12.38** (`element-hq/element-web`) served under `/element/` with Rust Crypto WASM enabled and custom **POLARIS Obsidian** dual-color theme (`#080B12` / `#42C8FF` / `#FF405C`).
- **Remote Access:** Private Tailscale HTTPS (`https://polaris-server.tail4490fc.ts.net`), zero public router ports exposed.

## 2. Configuration & File Locations (`polaris-server`)

| Component | Path | Permissions |
| :--- | :--- | :--- |
| Tuwunel binary | `/home/rawen/.local/bin/tuwunel` | `0755` |
| Homeserver config | `/home/rawen/.config/polaris-matrix/tuwunel.toml` | `0600` |
| Registration token (dormant) | `/home/rawen/.config/polaris-matrix/registration.token` | `0600` |
| Initial admin credentials | `/home/rawen/.config/polaris-matrix/initial-credentials.txt` | `0600` *(delete after changing password)* |
| RocksDB + Media storage | `/home/rawen/.local/share/polaris-matrix/db` | `0700` |
| Element Web static bundle | `/home/rawen/.local/share/polaris-matrix/element-web` | `0755` |
| Systemd homeserver unit | `/home/rawen/.config/systemd/user/polaris-matrix.service` | `0644` |
| Daily backup timer & service | `/home/rawen/.config/systemd/user/polaris-matrix-backup.{service,timer}` | `0644` |
| Matrix backups | `/var/lib/polaris/backups/matrix/` | `0700` |

## 3. Privacy & Federation Policy

- **End-to-End Encryption (E2EE):** Enabled by default at both server level (`enabled_by_default_for_room_type = "invite"`) and Element Web config (`e2ee.default = true`).
- **Closed Registration:** `registration.enable = false` (returns HTTP `403` to any uninvited registration attempt).
- **Federation Disabled (`federation.enable = false`):**
  - **What you CAN do:** Message privately across all of your own devices and any trusted users you explicitly create on `polaris-server.tail4490fc.ts.net` (e.g., family or friends on your tailnet).
  - **Trade-off:** You cannot message external federated Matrix accounts such as `@user:matrix.org`. Enabling federation later requires a public domain + HTTPS port `443`/`8448` and switching `federation.enable = true`.
- **Metadata Boundaries:** E2EE protects message bodies, reactions, and encrypted file attachments. The homeserver itself still stores unencrypted operational metadata: room IDs, room membership, event timestamps, device IDs, and tailnet peer IPs.

## 4. Connecting Devices, Verification & Key Recovery

1. **Retrieve initial password** via SSH:
   ```bash
   ssh polaris "cat ~/.config/polaris-matrix/initial-credentials.txt"
   ```
2. **Sign in inside POLARIS (`06 Messages`)** or at `https://polaris-server.tail4490fc.ts.net/element/`:
   - Homeserver: `https://polaris-server.tail4490fc.ts.net`
   - Username: `rawen` (`@rawen:polaris-server.tail4490fc.ts.net`)
3. **Change password** immediately (`Settings → General → Password`), then remove the bootstrap file:
   ```bash
   ssh polaris "rm -f ~/.config/polaris-matrix/initial-credentials.txt"
   ```
4. **Enable Secure Backup (Key Recovery):** `Settings → Security & Privacy → Secure Backup → Set up`. Save the generated **Security Key** in your password manager or offline.
5. **Connect iPhone / School Laptop / Gaming PC:**
   - **Browser / PWA:** Open `https://polaris-server.tail4490fc.ts.net` → **`06 Messages`**.
   - **iPhone native app:** Install **Element X** (supported via MSC3575 Sliding Sync) or **Element**, ensure **Tailscale** is ON, choose custom server `https://polaris-server.tail4490fc.ts.net`, sign in, and verify via **Emoji/QR** against your first device (or enter your Security Key).

## 5. Creating Additional Accounts (Without Opening Public Registration)

Option A — Inside Element's `#admins` room (as `@rawen`, who is server admin):
```text
!admin users create-user <username> <temporary-password>
```
Option B — Temporarily enable token-gated registration in `tuwunel.toml` (`enable = true`), share the secret token from `~/.config/polaris-matrix/registration.token`, then set `enable = false` and restart `polaris-matrix.service`.

## 6. Backup, Restore & Maintenance

- **Automated daily backup:** `polaris-matrix-backup.timer` runs `~/POLARIS/scripts/backup-matrix.sh` daily, keeping the 7 newest verified `.tar.gz` archives in `/var/lib/polaris/backups/matrix/`.
- **Manual backup:** Click **Create Matrix Backup** in `POLARIS → 06 Messages → B // Security, Devices & Backups` or run `~/POLARIS/scripts/backup-matrix.sh`.
- **Restore from backup:**
  ```bash
  systemctl --user stop polaris-matrix.service
  mv ~/.local/share/polaris-matrix/db ~/.local/share/polaris-matrix/db.pre-restore
  tar -xzf /var/lib/polaris/backups/matrix/matrix-backup-<STAMP>.tar.gz -C ~/.local/share/polaris-matrix db
  systemctl --user start polaris-matrix.service
  ~/.local/bin/tuwunel -c ~/.config/polaris-matrix/tuwunel.toml --health-check
  ```
- **Updating Tuwunel / Element Web:**
  1. Run `~/POLARIS/scripts/backup-matrix.sh` first.
  2. Download the new release asset from `matrix-construct/tuwunel` or `element-hq/element-web`.
  3. Replace `~/.local/bin/tuwunel` (after `systemctl --user stop polaris-matrix.service`) or `~/.local/share/polaris-matrix/element-web/`.
  4. Start `polaris-matrix.service` and verify `--health-check`.
