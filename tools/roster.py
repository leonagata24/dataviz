#!/usr/bin/env python3
"""Viz-of-the-day roster. The home page shows ROSTER.keys[days since ROSTER.start] (one key per day, ~400 days).
Usage:
  python3 tools/roster.py init  <start YYYY-MM-DD> key1 key2 ...   # build a fresh roster, one cycle repeated
  python3 tools/roster.py add   <key>                              # slot a new viz into tomorrow; everything already shown or scheduled today stays put
Run from the repo root, then commit index.html."""
import re, sys, datetime as dt
P = "index.html"; N = 400
s = open(P).read()
def build(start, order):
    return {"start": start, "keys": [order[i % len(order)] for i in range(N)]}
def write(r):
    line = "const ROSTER=" + __import__("json").dumps(r, separators=(",", ":")) + ";"
    global s
    s = re.sub(r"const ROSTER=\{.*?\};", lambda m: line, s, count=1, flags=re.S) if "const ROSTER=" in s else s.replace("const FEAT=", line + "\nconst FEAT=", 1)
    open(P, "w").write(s)
cmd = sys.argv[1]
if cmd == "init":
    write(build(sys.argv[2], sys.argv[3:]))
elif cmd == "add":
    import json
    r = json.loads(re.search(r"const ROSTER=(\{.*?\});", s, re.S).group(1))
    start = dt.date.fromisoformat(r["start"]); today = dt.date.today()
    n = (today - start).days
    tomorrow = r["keys"][n + 1:]
    cycle = []
    for k in tomorrow:
        if k not in cycle: cycle.append(k)
    cycle = [sys.argv[2]] + [k for k in cycle if k != sys.argv[2]]
    keep = r["keys"][: n + 1]
    keys = keep + [cycle[i % len(cycle)] for i in range(N)]
    write({"start": r["start"], "keys": keys[: max(N, len(keep) + len(cycle))]})
