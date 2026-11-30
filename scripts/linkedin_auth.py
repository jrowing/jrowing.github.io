#!/usr/bin/env python3
"""Get (or renew) the LinkedIn access token the posting Actions use.

Run this on your Mac, from the repo folder:

    python3 scripts/linkedin_auth.py

It asks for your LinkedIn app's Client ID and Client Secret (from the app's
Auth tab at https://www.linkedin.com/developers/apps), opens LinkedIn in your
browser so you can approve it, then saves the token to GitHub for you if the
`gh` command-line tool is installed and logged in. Otherwise it tells you what
to paste where.

LinkedIn tokens last 60 days, so you'll run this about six times a year. The
drip Action opens a GitHub issue to remind you ten days before it runs out.

One-off setup in the LinkedIn app: on the Auth tab, add this redirect URL:
    http://localhost:8765/callback
"""
import datetime
import getpass
import http.server
import json
import os
import secrets
import shutil
import subprocess
import sys
import urllib.parse
import urllib.request
import webbrowser

PORT = 8765
REDIRECT = f"http://localhost:{PORT}/callback"
SCOPES = "openid profile w_member_social"
REPO = "jrowing/jrowing.github.io"


def main():
    cid = os.environ.get("LINKEDIN_CLIENT_ID") or input("LinkedIn app Client ID: ").strip()
    csec = os.environ.get("LINKEDIN_CLIENT_SECRET") or getpass.getpass("LinkedIn app Client Secret (hidden): ").strip()
    state = secrets.token_urlsafe(16)
    url = "https://www.linkedin.com/oauth/v2/authorization?" + urllib.parse.urlencode({
        "response_type": "code", "client_id": cid, "redirect_uri": REDIRECT,
        "state": state, "scope": SCOPES})

    got = {}

    class Handler(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            if not self.path.startswith("/callback"):
                self.send_response(404); self.end_headers(); return
            got.update({k: v[0] for k, v in q.items()})
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            msg = "Done. You can close this tab and go back to the terminal." if "code" in got \
                else f"LinkedIn said: {got.get('error_description', got.get('error', 'no code'))}"
            self.wfile.write(f"<p style='font:16px sans-serif'>{msg}</p>".encode())

        def log_message(self, *a):
            pass

    server = http.server.HTTPServer(("127.0.0.1", PORT), Handler)
    print("\nOpening LinkedIn in your browser. Approve the app, then come back here.")
    print(f"(If nothing opens, paste this into your browser:\n{url})\n")
    webbrowser.open(url)
    while "code" not in got and "error" not in got:
        server.handle_request()
    server.server_close()

    if "error" in got:
        sys.exit(f"LinkedIn refused: {got.get('error_description', got['error'])}")
    if got.get("state") != state:
        sys.exit("State didn't match, so I've stopped. Try again.")

    body = urllib.parse.urlencode({
        "grant_type": "authorization_code", "code": got["code"], "redirect_uri": REDIRECT,
        "client_id": cid, "client_secret": csec}).encode()
    req = urllib.request.Request("https://www.linkedin.com/oauth/v2/accessToken", data=body,
                                 headers={"Content-Type": "application/x-www-form-urlencoded"})
    try:
        tok = json.load(urllib.request.urlopen(req, timeout=30))
    except urllib.error.URLError as e:
        if "CERTIFICATE" in str(e).upper():
            sys.exit("Python can't check certificates. Run 'Install Certificates.command' "
                     "from your Python folder in Applications, then try again.")
        raise
    token = tok["access_token"]
    expires = (datetime.date.today() + datetime.timedelta(seconds=int(tok.get("expires_in", 5184000)))).isoformat()

    me = json.load(urllib.request.urlopen(urllib.request.Request(
        "https://api.linkedin.com/v2/userinfo", headers={"Authorization": f"Bearer {token}"}), timeout=30))
    print(f"Signed in as {me.get('name', '?')}. Token valid until {expires}.")

    if shutil.which("gh"):
        subprocess.run(["gh", "secret", "set", "LINKEDIN_ACCESS_TOKEN", "--repo", REPO],
                       input=token.encode(), check=True)
        subprocess.run(["gh", "variable", "set", "LINKEDIN_TOKEN_EXPIRES", "--repo", REPO,
                        "--body", expires], check=True)
        print("Saved to GitHub. All done.")
    else:
        print("\nThe GitHub command-line tool (gh) isn't installed, so add these by hand at")
        print(f"https://github.com/{REPO}/settings/secrets/actions")
        print("  Secrets tab   -> LINKEDIN_ACCESS_TOKEN  = the token below")
        print(f"  Variables tab -> LINKEDIN_TOKEN_EXPIRES = {expires}")
        print("\nToken (treat it like a password; don't paste it anywhere else):\n")
        print(token)


if __name__ == "__main__":
    main()
