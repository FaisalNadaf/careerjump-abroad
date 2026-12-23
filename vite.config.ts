import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

async function sha256Base64(text: string): Promise<string> {
	const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
	return btoa(String.fromCharCode(...new Uint8Array(digest)));
}

/**
 * Production-only Content-Security-Policy (as a <meta> tag, so it works on any
 * static host). Inline scripts are allowed by exact SHA-256 hash; no
 * 'unsafe-inline'. connect-src is derived from the configured waitlist endpoint.
 * Headers a <meta> CSP cannot express (frame-ancestors, HSTS, nosniff) belong
 * on the host: see docs/deployment-security.md.
 */
function contentSecurityPolicy(endpoint: string): Plugin {
	return {
		name: "careerjump-csp",
		apply: "build",
		transformIndexHtml: {
			order: "post",
			async handler(html) {
				const inlineScripts = [
					...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g),
				].map((m) => m[1]);
				// Browsers hash the parsed script text, where CRLF/CR are normalised to LF.
				const hashes = await Promise.all(
					inlineScripts.map((body) => sha256Base64(body.replace(/\r\n?/g, "\n"))),
				);

				const connect = new Set(["'self'"]);
				if (endpoint) {
					try {
						const url = new URL(endpoint);
						connect.add(url.origin);
						// Apps Script answers via a redirect to googleusercontent.com.
						if (url.hostname === "script.google.com") connect.add("https://script.googleusercontent.com");
					} catch {
						/* invalid endpoint: the form reports "not configured" at runtime */
					}
				}

				const policy = [
					"default-src 'self'",
					["script-src 'self'", ...hashes.map((h) => `'sha256-${h}'`)].join(" "),
					"style-src 'self'",
					"font-src 'self'",
					"img-src 'self' data:",
					"media-src 'self'",
					`connect-src ${[...connect].join(" ")}`,
					// The office map on the Contact page.
					"frame-src https://www.google.com",
					"object-src 'none'",
					"base-uri 'self'",
					"form-action 'self'",
				].join("; ");

				return html.replace(
					/(<meta charset="UTF-8" \/>)/,
					`$1\n\t\t<meta http-equiv="Content-Security-Policy" content="${policy}" />`,
				);
			},
		},
	};
}

export default defineConfig(({ mode, isSsrBuild }) => {
	const env = loadEnv(mode, ".", "VITE_");
	return {
		plugins: [react(), contentSecurityPolicy((env.VITE_WAITLIST_ENDPOINT ?? "").trim())],
		server: { port: 5173 },
		build: {
			target: "es2020",
			cssCodeSplit: false,
			// Read, then deleted, by scripts/prerender.mjs.
			manifest: !isSsrBuild,
			copyPublicDir: !isSsrBuild,
		},
	};
});
