import json
from pathlib import Path

p = Path(__file__).resolve().parents[1] / "planning" / "08-CONTENT-LOCK.json"
d = json.loads(p.read_text(encoding="utf-8"))
changed = False


def walk(o):
    global changed
    if isinstance(o, dict):
        oid = o.get("id", "")
        if oid.startswith("svc.special") and "includesEn" in o and not o.get("includesLabelEn"):
            o["includesLabelEn"] = "Service Includes"
            changed = True
        if oid.startswith("svc.partnership") and "includesEn" in o and not o.get("includesLabelEn"):
            o["includesLabelEn"] = "What's Included"
            changed = True
        for v in o.values():
            walk(v)
    elif isinstance(o, list):
        for i in o:
            walk(i)


walk(d)
if changed:
    p.write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
print("changed", changed)
