import sys
import http.server
import socketserver

# Usage: python3 http_mock.py <PORT> <SERVER_HEADER>
if len(sys.argv) < 3:
    sys.exit(1)

PORT = int(sys.argv[1])
BANNER = sys.argv[2]

class FingerprintHandler(http.server.SimpleHTTPRequestHandler):
    def version_string(self):
        return BANNER # Spoof the server string for fingerprinting

print(f"Starting HTTP Mock on {PORT} with banner '{BANNER}'")
with socketserver.TCPServer(("", PORT), FingerprintHandler) as httpd:
    httpd.serve_forever()