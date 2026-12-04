"""Inject the payload and the packed forest into the HTML template."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
tpl = (ROOT / "build" / "report_template.html").read_text(encoding="utf-8")
payload = json.loads((ROOT / "build" / "web_payload.json").read_text(encoding="utf-8"))
model = json.loads((ROOT / "build" / "web_model.json").read_text(encoding="utf-8"))

for token in ("__PAYLOAD__", "__MODEL__"):
    if token not in tpl:
        sys.exit(f"template is missing {token}")

html = (tpl
        .replace("__PAYLOAD__", json.dumps(payload, separators=(",", ":")))
        .replace("__MODEL__", json.dumps(model, separators=(",", ":"))))

out = ROOT / "Kanya-Kanya_Integrated_Final_Project" / "Data_Science" / "07_hotel_bookings_report.html"
out.write_text(html, encoding="utf-8")
print(f"wrote {out.relative_to(ROOT)}  {out.stat().st_size / 1024 / 1024:.2f} MB")
print("rows", payload["meta"]["clean"], "trees", model["offsets"][-1] and len(model["offsets"]) - 1)
