import { redactSecrets } from './secrets.mjs';

/**
 * Lightweight HTTPS/HTTP client for talking to a self-hosted POLARIS Web Server
 * (e.g., on your 24/7 Debian laptop over Tailscale HTTPS).
 */
export class PolarisRemoteClient {
  constructor({
    url,
    token,
    fetchImpl = globalThis.fetch,
    timeoutMs = 12000,
    maxGetRetries = 1,
    retryDelayMs = 250,
  }) {
    this.baseUrl = url.replace(/\/+$/, '');
    this.token = token;
    this.fetchImpl = fetchImpl;
    this.timeoutMs = timeoutMs;
    this.maxGetRetries = Math.max(0, Number(maxGetRetries) || 0);
    this.retryDelayMs = Math.max(0, Number(retryDelayMs) || 0);
    try {
      this.host = new URL(this.baseUrl).host;
    } catch {
      this.host = this.baseUrl;
    }
  }

  async request(method, apiPath, { query = null, body = null } = {}) {
    const upperMethod = String(method || 'GET').toUpperCase();
    let fullUrl = `${this.baseUrl}${apiPath}`;
    if (query) {
      const qs = new URLSearchParams();
      for (const [k, v] of Object.entries(query)) {
        if (v !== undefined && v !== null && v !== '') qs.set(k, String(v));
      }
      const s = qs.toString();
      if (s) fullUrl += `?${s}`;
    }

    const maxAttempts = upperMethod === 'GET' ? 1 + this.maxGetRetries : 1;

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);

      try {
        const headers = {
          Authorization: `Bearer ${this.token}`,
          Accept: 'application/json',
        };
        const opts = { method: upperMethod, headers, signal: controller.signal };
        if (body !== null) {
          headers['Content-Type'] = 'application/json';
          opts.body = JSON.stringify(body);
        }

        const resp = await this.fetchImpl(fullUrl, opts);
        const data = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          const msg = data.error || `Remote POLARIS server returned HTTP ${resp.status}`;
          const httpErr = new Error(redactSecrets(msg, [this.token]));
          httpErr.isHttpError = true;
          throw httpErr;
        }
        return data;
      } catch (err) {
        clearTimeout(timer);
        if (!err?.isHttpError && attempt < maxAttempts) {
          if (this.retryDelayMs > 0) {
            await new Promise((r) => setTimeout(r, this.retryDelayMs));
          }
          continue;
        }
        const causeCode = err?.cause?.code || '';
        const rawMsg = err?.message || String(err);
        const detailed = causeCode && !rawMsg.includes(causeCode) ? `${rawMsg} (${causeCode})` : rawMsg;
        const msg = redactSecrets(detailed, [this.token]);
        throw new Error(`Remote POLARIS sync error (${this.host}): ${msg}`);
      } finally {
        clearTimeout(timer);
      }
    }
  }
}
