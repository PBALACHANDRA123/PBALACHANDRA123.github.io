"""Check sample responses using the public endpoint. No access key required."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
from urllib.request import Request, urlopen
import json

BASE = 'https://balu-relay-langgraph.zestyburr128.chatgpt.site'
HERE = Path(__file__).resolve().parent
expected = json.loads((HERE / 'expected.json').read_text())
projects = json.loads((HERE / 'catalog.json').read_text())


def verify(key):
    endpoint = f'{BASE}/api/projects/{key}/run'
    body = json.dumps(projects[key]['sample']).encode()
    req = Request(endpoint, data=body, headers={'Content-Type': 'application/json'})
    with urlopen(req, timeout=60) as response:
        actual = json.load(response)
        return {'project': key, 'http': response.status, 'matches': actual == expected[key]}


if __name__ == '__main__':
    with ThreadPoolExecutor(max_workers=4) as pool:
        results = list(pool.map(verify, projects))
    print(json.dumps(results, indent=2))
    if not all(r['http'] == 200 and r['matches'] for r in results):
        raise SystemExit(1)
