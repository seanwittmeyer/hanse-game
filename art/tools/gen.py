#!/usr/bin/env python3
# gemini-3.1-flash-image REST core. Key: GEMINI_API_KEY env var, or a .env beside
# this file (scratchpad copy) — NEVER committed. See art/tools/README.md.
import base64, json, os, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))

def _key():
    k = os.environ.get('GEMINI_API_KEY')
    if not k and os.path.exists(os.path.join(HERE, '.env')):
        for ln in open(os.path.join(HERE, '.env')):
            if ln.startswith('GEMINI_API_KEY='):
                k = ln.strip().split('=', 1)[1]
    assert k, 'GEMINI_API_KEY missing (env var or .env beside gen.py)'
    return k

URL = ('https://generativelanguage.googleapis.com/v1beta/models/'
       'gemini-3.1-flash-image:generateContent?key=')

def _call(parts, tries=4, aspect='1:1'):
    body = json.dumps({
        'contents': [{'parts': parts}],
        'generationConfig': {'responseModalities': ['IMAGE'],
                             'imageConfig': {'aspectRatio': aspect}},
    }).encode()
    for a in range(tries):
        try:
            req = urllib.request.Request(URL + _key(), data=body,
                                         headers={'Content-Type': 'application/json'})
            with urllib.request.urlopen(req, timeout=180) as r:
                j = json.load(r)
            for p in j['candidates'][0]['content']['parts']:
                if 'inlineData' in p:
                    return base64.b64decode(p['inlineData']['data'])
            raise RuntimeError('no image part: ' + json.dumps(j)[:400])
        except Exception:
            if a == tries - 1:
                raise
            time.sleep(3 * (a + 1))

def generate(prompt, aspect='1:1'):
    """One render. aspect '1:1' (icons, portraits, tiles) or '3:2' (boards)."""
    return _call([{'text': prompt}], aspect=aspect)

def generate_edit(prompt, png_bytes):
    """Image-edit: add/change a prop while keeping the base image identical."""
    return _call([{'text': prompt},
                  {'inline_data': {'mime_type': 'image/png',
                                   'data': base64.b64encode(png_bytes).decode()}}])
