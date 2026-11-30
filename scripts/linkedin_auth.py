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
import urllib.error
import urllib.parse
import urllib.request
import webbrowser

PORT = 8765
REDIRECT = f"http://localhost:{PORT}/callback"
SCOPES = "openid profile w_member_social"
REPO = "jrowing/jrowing.github.io"


def fetch_json(url, form=None, token=None):
    """GET (or form POST) returning JSON. Uses Python first; if Python can't
    check certificates (common with python.org installs on a Mac), uses the
    Mac's own curl, which uses the system's certificates."""
    headers = {}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    data = urllib.parse.urlencode(form).encode() if form else None
    if form:
        headers["Content-Type"] = "application/x-www-form-urlencoded"
    try:
        req = urllib.request.Request(url, data=data, headers=headers)
        return json.load(urllib.request.urlopen(req, timeout=30))
    except urllib.error.HTTPError as e:
        sys.exit(f"LinkedIn said {e.code}: {e.read().decode(errors='replace')[:400]}")
    except urllib.error.URLError as e:
        if "CERTIFICATE" not in str(e).upper() or not shutil.which("curl"):
            raise
    cmd = ["curl", "-sS", "--fail-with-body", url]
    for k, v in headers.items():
        cmd += ["-H", f"{k}: {v}"]
    if data is not None:
        cmd += ["--data-binary", "@-"]
    r = subprocess.run(cmd, input=data, capture_output=True)
    if r.returncode != 0:
        sys.exit(f"LinkedIn request failed: {(r.stdout or r.stderr).decode(errors='replace')[:400]}")
    return json.loads(r.stdout)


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

    tok = fetch_json("https://www.linkedin.com/oauth/v2/accessToken", form={
        "grant_type": "authorization_code", "code": got["code"], "redirect_uri": REDIRECT,
        "client_id": cid, "client_secret": csec})
    token = tok["access_token"]
    expires = (datetime.date.today() + datetime.timedelta(seconds=int(tok.get("expires_in", 5184000)))).isoformat()

    me = fetch_json("https://api.linkedin.com/v2/userinfo", token=token)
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
