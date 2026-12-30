#!/usr/bin/env python3
# gemini-nano-banana-3 REST core ("Nano Banana 3"). The key travels in the x-goog-api-key
# header: a network secret on the cloud environment fills it in, or NANOBANANA / GEMINI_API_KEY / a .env
# beside a scratchpad copy of this file supplies it. NEVER committed. See art/tools/README.md.
import base64, json, os, sys, time, urllib.error, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))

def _key():
    k = os.environ.get('NANOBANANA') or os.environ.get('GEMINI_API_KEY')
    if not k and os.path.exists(os.path.join(HERE, '.env')):
        for ln in open(os.path.join(HERE, '.env')):
            if ln.startswith('GEMINI_API_KEY='):
                k = ln.strip().split('=', 1)[1]
    return k or 'placeholder'      # the network secret replaces this on the way out

BASE = 'https://generativelanguage.googleapis.com/v1beta/models'
URL = BASE + '/gemini-nano-banana-3:generateContent'

def _open(url, body=None, timeout=300):
    req = urllib.request.Request(url, data=body, headers={
        'Content-Type': 'application/json', 'x-goog-api-key': _key()})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        msg = f'HTTP {e.code}: ' + e.read().decode('utf8', 'replace')[:400]
        if e.code in (400, 401, 402, 403, 404):
            raise SystemExit(msg)          # a retry cannot fix these
        raise RuntimeError(msg)

def _call(parts, tries=4, aspect='1:1', size=None):
    cfg = {'aspectRatio': aspect}
    if size:
        cfg['imageSize'] = size            # '1K' '2K' '4K', capital K
    body = json.dumps({
        'contents': [{'parts': parts}],
        'generationConfig': {'responseModalities': ['IMAGE'], 'imageConfig': cfg},
    }).encode()
    for a in range(tries):
        try:
            j = _open(URL, body)
            for p in j['candidates'][0]['content']['parts']:
                if 'inlineData' in p and not p.get('thought'):
                    return base64.b64decode(p['inlineData']['data'])
            raise RuntimeError('no image part: ' + json.dumps(j)[:400])
        except Exception:
            if a == tries - 1:
                raise
            time.sleep(3 * (a + 1))

def _img(data):
    """An inline image part; the type is read from the bytes (the kit keeps JPEGs named .png)."""
    mime = 'image/jpeg' if data[:3] == b'\xff\xd8\xff' else 'image/png'
    return {'inline_data': {'mime_type': mime, 'data': base64.b64encode(data).decode()}}

def generate(prompt, aspect='1:1', size=None):
    """One render. aspect '1:1' (icons, portraits, tiles) or '3:2' (boards)."""
    return _call([{'text': prompt}], aspect=aspect, size=size)

def generate_edit(prompt, png_bytes, aspect='1:1', size=None):
    """Image-edit: add/change a prop while keeping the base image identical."""
    return _call([{'text': prompt}, _img(png_bytes)], aspect=aspect, size=size)

def generate_from(prompt, refs, aspect='16:9', size='4K'):
    """Paint from references. refs = [(caption, bytes), ...], in the order the prompt names them."""
    parts = []
    for cap, data in refs:
        parts += [{'text': cap}, _img(data)]
    return _call(parts + [{'text': prompt}], aspect=aspect, size=size)

if __name__ == '__main__' and sys.argv[1:] == ['check']:
    _open(BASE + '?pageSize=1', timeout=30)   # free: lists one model, makes no image
    print('key works')
