import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

// Cloudflare hosting config (OpenNext adapter).
// ISR page cache lives in the R2 bucket bound as NEXT_INC_CACHE_R2_BUCKET
// (see wrangler.jsonc). The app database stays on Firebase — unchanged.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
});
