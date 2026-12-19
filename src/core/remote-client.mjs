import { redactSecrets } from './secrets.mjs';

/**
 * Lightweight HTTPS/HTTP client for talking to a self-hosted POLARIS Web Server
 * (e.g., on your 24/7 Ubuntu laptop over Tailscale HTTPS).
 */
export class PolarisRemoteClient {
  constructor({ url, token, fetchImpl = globalThis.fetch, timeoutMs = 12000 }) {
    this.baseUrl = url.replace(/\/+$/, '');
    this.token = token;
    this.fetchImpl = fetchImpl;
    this.timeoutMs = timeoutMs;
  }

  async request(method, apiPath, { query = null, body = null } = {}) {
    let fullUrl = `${this.baseUrl}${apiPath}`;
    if (query) {
      const qs = new URLSearchParams();
      for (const [k, v] of Object.entries(query)) {
        if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
      }
      const s = qs.toString();
      if (s) fullUrl += `?${s}`;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);

    try {
      const headers = {
        Authorization: `Bearer ${this.token}`,
        Accept: 'application/json',
      };
      const opts = { method, headers, signal: controller.signal };
      if (body !== null) {
        headers['Content-Type'] = 'application/json';
        opts.body = JSON.stringify(body);
      }

      const resp = await this.fetchImpl(fullUrl, opts);
      const data = await resp.json().catch(() => ({}));
      if (!resp.ok) {
        const msg = data.error || `Remote POLARIS server returned HTTP ${resp.status}`;
        throw new Error(redactSecrets(msg, [this.token]));
      }
      return data;
    } catch (err) {
      const msg = redactSecrets(err?.message || String(err), [this.token]);
      throw new Error(`Remote POLARIS sync error (${new URL(this.baseUrl).host}): ${msg}`);
    } finally {
      clearTimeout(timer);
    }
  }
}
