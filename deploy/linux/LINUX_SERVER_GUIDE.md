# POLARIS 24/7 Ubuntu Server Deployment Guide (Ryzen 3 Laptop)

Turn your Ryzen 3 laptop (`256 GB SSD`, `4 GB RAM`) into a quiet, ~€2/month 24/7 private POLARIS server synced across your **Home PC**, **School Laptop**, and **iPhone**.

---

## Step 1 — Install Ubuntu Server 24.04 LTS on the Old Laptop

1. On your Windows PC, download **Ubuntu Server 24.04 LTS** ISO (`ubuntu.com/download/server`) and **Rufus** (`rufus.ie`).
2. Flash the ISO to an empty USB stick (8 GB+).
3. Boot the Ryzen 3 laptop from USB (press `F12` / `F2` / `Esc` at startup depending on laptop brand).
4. During installation:
   - Connect to Ethernet (best) or Wi-Fi.
   - Choose **Ubuntu Server (minimized)** or standard Ubuntu Server.
   - Create your Linux username (e.g., `rawen`) and hostname **`polaris-server`**.
   - **Check "Install OpenSSH server"** so you can manage the laptop from your main PC after setup.
5. Reboot and remove the USB stick.
   *(Tip: Check the laptop's BIOS for a battery conservation / 60–80% charge-limit setting if available, and keep it on a flat surface for airflow.)*

---

## Step 2 — Clone POLARIS & Run the Setup Script

Log into the Ubuntu laptop (directly or over SSH `ssh rawen@<laptop-local-ip>`):

```bash
git clone https://github.com/rawen9482/POLARIS.git ~/POLARIS
cd ~/POLARIS
chmod +x deploy/linux/setup-ubuntu-server.sh
./deploy/linux/setup-ubuntu-server.sh
```

Then connect Tailscale and turn on automatic private HTTPS:

```bash
sudo tailscale up --hostname=polaris-server
sudo tailscale serve --bg http://127.0.0.1:4310
tailscale serve status
```

Tailscale will display your private HTTPS URL, e.g.:
`https://polaris-server.<your-tailnet>.ts.net`

*(Note: You may need to enable **MagicDNS** and **HTTPS Certificates** once in your free Tailscale admin console at `login.tailscale.com/admin/dns`.)*

---

## Step 3 — Migrate Your Existing Data (`polaris.db` + `secrets.json`)

This transfers your KM1–KM5 scores, DP1–DP25 statuses, Python course, Knowledge Vault notes, and Windesheim iCal key cleanly from your Windows Home PC to the Ubuntu server.

1. First, temporarily stop POLARIS on the Ubuntu server so SQLite copies cleanly:
   ```bash
   sudo systemctl stop polaris-web
   ```
2. From PowerShell on your **Windows Home PC**, copy your verified database and secrets over SSH:
   ```powershell
   scp "$env:USERPROFILE\.gemini\antigravity\plugin_data\polaris\polaris.db" rawen@polaris-server:/var/lib/polaris/polaris.db
   scp "$env:USERPROFILE\.gemini\antigravity\plugin_data\polaris\secrets.json" rawen@polaris-server:/var/lib/polaris/secrets.json
   ```
3. Back on the **Ubuntu server**, lock down `secrets.json`, restart the server, and display your pairing token:
   ```bash
   chmod 600 /var/lib/polaris/secrets.json
   sudo systemctl start polaris-web
   node ~/POLARIS/scripts/manage-remote.mjs show-token --data-dir=/var/lib/polaris
   ```

*(You can now close the Ryzen 3 laptop's lid — the screen turns off while POLARIS keeps running 24/7, automatically refreshing your Windesheim timetable every 4 hours and creating daily verified SQLite backups!)*

---

## Step 4 — Pair Your iPhone (Home Screen App)

1. Install **Tailscale** from the iOS App Store and sign in with the same account.
2. Open **Safari** and go to `https://polaris-server.<your-tailnet>.ts.net`.
3. Paste your server access token once and tap **Sign In** (stays signed in for 30 days via an `HttpOnly` cookie).
4. Tap Safari's **Share** icon → **Add to Home Screen** → name it **POLARIS**.

---

## Step 5 — Connect Home PC & School Laptop (Antigravity + Browser)

- **Browser on School Laptop:** Install Tailscale, open `https://polaris-server.<your-tailnet>.ts.net`, and sign in once.
- **Antigravity ALIE + POLARIS Side Pane (Home PC & School Laptop):**
  Run this once on each PC where Antigravity is installed:
  ```powershell
  cd "c:\Users\salam\Documents\Ai engineering\POLARIS"
  node scripts/manage-remote.mjs connect --url "https://polaris-server.<your-tailnet>.ts.net" --token "<your-token>"
  ```
  Restart/refresh the `polaris_command_center` MCP server in Antigravity. From that point on, **Home PC ALIE**, **School Laptop**, and **iPhone** all read and write the **exact same live database** on your Ubuntu server!

---

## Step 6 — Optional: 24/7 ALIE on Your iPhone (`agy remote-control`)

This adds full **ALIE** chat (with all `polaris_*` tools and Study Dojo) on your iPhone **24/7 for \$0 extra cost** using your existing Google AI Pro plan, even when your Home PC is turned off.

1. **Install Antigravity CLI (`agy`) on the Ubuntu server:**
   ```bash
   curl -fsSL https://antigravity.google/cli/install.sh | bash
   source ~/.bashrc
   agy --version
   ```
   *(If `antigravity.google/cli/install.sh` changes in a future release, check `https://antigravity.google/docs/cli/reference.md`.)*

2. **Build the local `polaris` plugin on the Ubuntu server & point it at `polaris-web`:**
   ```bash
   cd ~/POLARIS
   npm install
   node scripts/build.mjs
   ```
   Copy your redacted ALIE rules file from your Windows Home PC (PowerShell) onto the Ubuntu server:
   ```powershell
   scp "$env:USERPROFILE\.gemini\config\plugins\polaris\rules\AGENTS.md" rawen@polaris-server:~/.gemini/config/plugins/polaris/rules/AGENTS.md
   ```
   Back on the Ubuntu server, connect the server's `polaris` plugin to `http://127.0.0.1:4310` so `agy` and `polaris-web.service` share the **single** live `/var/lib/polaris/polaris.db`:
   ```bash
   TOKEN="$(node ~/POLARIS/scripts/manage-remote.mjs show-token --data-dir=/var/lib/polaris | sed -n '2p')"
   node ~/POLARIS/scripts/manage-remote.mjs connect --url "http://127.0.0.1:4310" --token "$TOKEN"
   ```

3. **Sign in to Google once (over SSH) & start Remote Control:**
   ```bash
   agy
   ```
   Follow the printed authorization URL in your browser to sign into your Google account, then exit (`Ctrl+D Ctrl+D`) and start the background remote daemon:
   ```bash
   agy remote-control start
   agy remote-control status
   ```

4. **Open ALIE on Your iPhone:**
   - Open **Safari** and go to **`https://antigravity.google.com`**.
   - Sign in with the same Google account and pick **`polaris-server`**.
   - Tap **Share → Add to Home Screen** (name it **ALIE**).
   - You now have **two iPhone Home Screen apps**: **POLARIS** (instant dashboard/tasks/schedule/scores) and **ALIE** (24/7 AI mentor & Study Dojo connected to the exact same live database).

---

### Useful Maintenance Commands on the Ubuntu Server

```bash
# View live server logs
journalctl -u polaris-web -f

# Check Antigravity Remote Control daemon status (if Step 6 enabled)
agy remote-control status

# Update POLARIS after pushing new code to GitHub
cd ~/POLARIS && git pull && sudo systemctl restart polaris-web

# Rotate access token if a device is ever lost
node ~/POLARIS/scripts/manage-remote.mjs rotate-token --data-dir=/var/lib/polaris && sudo systemctl restart polaris-web
```
