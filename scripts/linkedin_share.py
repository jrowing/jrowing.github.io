#!/usr/bin/env python3
"""Share jrowing.com writing on LinkedIn (personal profile).

Two modes, used by the workflows in .github/workflows/:

  linkedin_share.py share FILE...   Share these _writing files now (new posts, or by hand).
  linkedin_share.py drip            Maybe share one random not-yet-shared article.

Only _writing/ is shared (no tools or resources). Each post's LinkedIn text comes
from _data/linkedin-intros.yml (keyed by file name, without extension). If a
post isn't in there, its front-matter description is used instead. Set an
entry to `false`, or put `linkedin: false` in a post's front matter, to keep it
off LinkedIn.

Every share is recorded in _data/linkedin.json so nothing goes out twice.

Drip pacing (env, all optional):
  DRIP_CHANCE    chance that any one scheduled run posts       (default 0.10)
  DRIP_MIN_DAYS  minimum days since the last LinkedIn share     (default 4)

Env: LINKEDIN_ACCESS_TOKEN (from scripts/linkedin_auth.py), SITE_URL,
     LINKEDIN_VERSION (YYYYMM, default below).
"""
import glob
import io
import json
import os
import random
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import datetime

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bluesky_share import (front_matter, shareable, page_path, clip,  # noqa: E402
                           wait_until_live, now, iso)

TOKEN = os.environ.get("LINKEDIN_ACCESS_TOKEN", "").strip()
SITE = os.environ.get("SITE_URL", "https://www.jrowing.com").rstrip("/")
VERSION = os.environ.get("LINKEDIN_VERSION", "202610")
DRIP_CHANCE = float(os.environ.get("DRIP_CHANCE", "0.10"))
DRIP_MIN_DAYS = float(os.environ.get("DRIP_MIN_DAYS", "4"))
DATA = "_data/linkedin.json"
INTROS = "_data/linkedin-intros.yml"
API = "https://api.linkedin.com"


# ── helpers ──────────────────────────────────────────────────────────────────

def say(msg):
    """Print, and also show on the Action run's summary page."""
    print(msg)
    summary = os.environ.get("GITHUB_STEP_SUMMARY")
    if summary:
        with open(summary, "a", encoding="utf-8") as f:
            f.write(msg + "\n\n")


def fail(msg):
    say("**Failed:** " + msg)
    sys.exit(1)


class LinkedInError(Exception):
    pass


def request(method, url, data=None, headers=None, raw=False, fatal=True):
    """Returns (status, headers, parsed body)."""
    h = {"Authorization": f"Bearer {TOKEN}",
         "LinkedIn-Version": VERSION,
         "X-Restli-Protocol-Version": "2.0.0"}
    h.update(headers or {})
    if data is not None and not raw:
        data = json.dumps(data).encode()
        h.setdefault("Content-Type", "application/json")
    req = urllib.request.Request(url, data=data, headers=h, method=method)
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            body = r.read()
            try:
                body = json.loads(body) if body else {}
            except ValueError:
                pass
            return r.status, r.headers, body
    except urllib.error.HTTPError as e:
        detail = e.read().decode(errors="replace")[:500]
        if not fatal:
            raise LinkedInError(f"HTTP {e.code}: {detail}")
        if e.code == 401:
            fail("LinkedIn rejected the access token (expired or revoked). "
                 "Run `python3 scripts/linkedin_auth.py` on your Mac to get a new one.\n\n"
                 + detail)
        fail(f"LinkedIn API error {e.code} for {url}:\n\n{detail}")


def load_json(path):
    try:
        return json.load(open(path, encoding="utf-8"))
    except (FileNotFoundError, ValueError):
        return {}


def save_data(data):
    os.makedirs(os.path.dirname(DATA), exist_ok=True)
    with open(DATA, "w", encoding="utf-8") as f:
        json.dump(dict(sorted(data.items())), f, indent=2, ensure_ascii=False)
        f.write("\n")


def load_intros():
    try:
        import yaml
    except ImportError:
        sys.exit("PyYAML is needed: pip install pyyaml")
    try:
        return yaml.safe_load(open(INTROS, encoding="utf-8")) or {}
    except FileNotFoundError:
        return {}


def candidate(file, intros):
    """(front matter, body, intro text) if this file should go to LinkedIn, else None."""
    if not file.startswith("_writing/"):
        return None
    s = shareable(file)
    if not s:
        return None
    fm, body = s
    if fm.get("linkedin", "").lower() == "false":
        return None
    name = os.path.splitext(os.path.basename(file))[0]
    intro = intros.get(name)
    if intro is False:
        return None
    if not intro:
        intro = re.sub(r"<[^>]+>|\$+", "", fm.get("description", "")).strip()
    return fm, body, intro


def little_escape(text):
    """LinkedIn's post text format treats these characters as markup."""
    return re.sub(r"([\\|{}@\[\]()<>#*_~])", r"\\\1", text)


# ── posting ──────────────────────────────────────────────────────────────────

class LinkedIn:
    def __init__(self):
        _, _, me = request("GET", f"{API}/v2/userinfo")
        self.author = f"urn:li:person:{me['sub']}"

    def thumbnail(self, body):
        m = re.search(r'<img[^>]+src="(/[^"]+\.(?:png|jpe?g|webp|gif))"', body, re.I) or \
            re.search(r'!\[[^\]]*\]\((/[^)\s]+\.(?:png|jpe?g|webp|gif))', body, re.I)
        if not m:
            return None
        path = urllib.parse.unquote(m.group(1)).lstrip("/")
        if not os.path.isfile(path) or os.path.getsize(path) == 0:
            return None
        try:
            from PIL import Image
            im = Image.open(path).convert("RGB")
            im.thumbnail((1200, 1200))
            buf = io.BytesIO()
            im.save(buf, "JPEG", quality=85)
        except Exception as e:
            print(f"  thumbnail skipped: {e}")
            return None
        try:
            _, _, res = request("POST", f"{API}/rest/images?action=initializeUpload",
                                data={"initializeUploadRequest": {"owner": self.author}},
                                fatal=False)
            up = res["value"]
            put = urllib.request.Request(up["uploadUrl"], data=buf.getvalue(), method="PUT",
                                         headers={"Authorization": f"Bearer {TOKEN}",
                                                  "Content-Type": "application/octet-stream"})
            urllib.request.urlopen(put, timeout=60).read()
            return up["image"]
        except Exception as e:
            detail = e.read().decode(errors="replace")[:300] if hasattr(e, "read") else ""
            say(f"Thumbnail upload failed ({e}), so this one posts without a picture. {detail}")
            return None

    def post(self, file, fm, body, intro):
        path = page_path(file)
        url = SITE + path
        name = os.path.splitext(os.path.basename(file))[0]
        title = fm.get("title") or name.replace("-", " ").capitalize()
        desc = re.sub(r"<[^>]+>|\$+", "", fm.get("description", "")).strip()
        article = {"source": url, "title": clip(title, 200), "description": clip(desc, 250)}
        thumb = self.thumbnail(body)
        if thumb:
            article["thumbnail"] = thumb
        post = {
            "author": self.author,
            "commentary": little_escape(intro.strip()),
            "visibility": "PUBLIC",
            "distribution": {"feedDistribution": "MAIN_FEED",
                             "targetEntities": [], "thirdPartyDistributionChannels": []},
            "content": {"article": article},
            "lifecycleState": "PUBLISHED",
            "isReshareDisabledByAuthor": False,
        }
        _, headers, _ = request("POST", f"{API}/rest/posts", data=post)
        urn = headers.get("x-restli-id", "")
        web = f"https://www.linkedin.com/feed/update/{urn}/" if urn else ""
        say(f"Posted **{title}** to LinkedIn: {web or '(no link returned)'}")
        return {"urn": urn, "url": web, "date": iso(now())}


# ── modes ────────────────────────────────────────────────────────────────────

def need_token():
    if not TOKEN:
        fail("GitHub has no `LINKEDIN_ACCESS_TOKEN` secret, so nothing went to LinkedIn. "
             "Run `python3 scripts/linkedin_auth.py` on your Mac, or check the secret is under "
             "Settings → Secrets and variables → Actions → **Repository secrets** "
             "with exactly that name.")


def cmd_share(files):
    need_token()
    data, intros = load_json(DATA), load_intros()
    li = None
    for f in files:
        c = candidate(f, intros)
        if not c:
            say(f"Skipped {f}: not a shareable article, or marked `linkedin: false`.")
            continue
        path = page_path(f)
        if path in data:
            say(f"Skipped {path}: already on LinkedIn."); continue
        if not wait_until_live(SITE + path):
            say(f"Skipped {path}: the page never went live."); continue
        li = li or LinkedIn()
        data[path] = li.post(f, *c)
        save_data(data)


def cmd_drip():
    need_token()
    data, intros = load_json(DATA), load_intros()
    todo = []
    for f in sorted(glob.glob("_writing/*")):
        c = candidate(f, intros)
        if c and page_path(f) not in data:
            todo.append((f, c))
    say(f"{len(todo)} articles still to share on LinkedIn.")
    if not todo:
        return

    dates = [v.get("date", "") for v in data.values() if v.get("date")]
    if dates:
        last = max(datetime.datetime.fromisoformat(d.replace("Z", "+00:00")) for d in dates)
        gap = (now() - last).total_seconds() / 86400
        if gap < DRIP_MIN_DAYS:
            say(f"Nothing posted: the last LinkedIn share was {gap:.1f} days ago, "
                f"and the minimum gap is {DRIP_MIN_DAYS:g} days.")
            return
    if os.environ.get("DRIP_FORCE") != "true" and random.random() > DRIP_CHANCE:
        say("Nothing posted this time (it only posts on about 1 run in "
            f"{round(1 / DRIP_CHANCE)}). To post one now, run it by hand with **post now** ticked.")
        return

    f, c = random.choice(todo)
    data[page_path(f)] = LinkedIn().post(f, *c)
    save_data(data)


if __name__ == "__main__":
    if len(sys.argv) >= 2 and sys.argv[1] == "drip":
        cmd_drip()
    elif len(sys.argv) >= 2 and sys.argv[1] == "share":
        cmd_share(sys.argv[2:])
    else:
        sys.exit(__doc__)
