#!/usr/bin/env python3
"""
Local dev server for this site that DISABLES caching.

Why: the plain `python3 -m http.server` lets the browser cache pages, so edits
sometimes don't show up until a hard-refresh. This server sends no-cache headers
on every response, so an ordinary reload always shows your latest changes.

It is also multi-threaded, so one slow/lingering request can't block the others.

Run it instead of the plain server:

    python3 serve.py

Then open http://localhost:4173
"""
import http.server

PORT = 4173


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


if __name__ == "__main__":
    http.server.ThreadingHTTPServer.allow_reuse_address = True
    with http.server.ThreadingHTTPServer(("", PORT), NoCacheHandler) as httpd:
        httpd.daemon_threads = True
        print(f"Serving this folder at http://localhost:{PORT}  (caching disabled, threaded)")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")
