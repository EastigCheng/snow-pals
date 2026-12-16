"""Only copy the public feed. An unavailable origin must not erase the mirror."""
import json, pathlib, urllib.request
url='https://snow-pals-kit-86.chirpytiger1024.chatgpt.site/api/feed'
with urllib.request.urlopen(url,timeout=25) as r:
    if r.headers.get_content_type()!='application/json':raise ValueError('Expected JSON')
    raw=r.read(3_000_000)
data=json.loads(raw)
if set(data)!={'start','revision','notes','noteVersion','miniUrl'}:raise ValueError('Unexpected schema')
for key in ['start','notes']:
    if not isinstance(data[key], list):raise ValueError(key)
    for entry in data[key]:
        if entry['url'] and not entry['url'].startswith(('https://','http://')):raise ValueError('URL')
path=pathlib.Path('data.json')
old=json.loads(path.read_bytes())
if any(data[key]<old[key] for key in ['revision','noteVersion']):raise ValueError('Outdated feed')
if data!=old:path.write_bytes(raw)
