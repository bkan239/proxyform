"""Generate the Stadt Zürich-style fillable housing application PDF (AcroForm)."""
import os
import sys

from reportlab.lib.colors import HexColor, black, white
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from app.company import COMPANY  # noqa: E402

W, H = A4
ACCENT = HexColor("#0353dc")
GREY = HexColor("#666666")
FIELD_BG = HexColor("#eef4ff")

out = "forms/housing_application.pdf"
os.makedirs("forms", exist_ok=True)
c = canvas.Canvas(out, pagesize=A4)

# header band
c.setFillColor(ACCENT)
c.rect(0, H - 90, W, 90, stroke=0, fill=1)
c.setFillColor(white)
c.setFont("Helvetica-Bold", 22)
c.drawString(40, H - 48, "Stadt Zürich · Vermietungen")
c.setFont("Helvetica", 12)
c.drawString(40, H - 70, "Bewerbung für eine städtische Wohnung · Application for Municipal Housing")

c.setFillColor(GREY)
c.setFont("Helvetica", 8.5)
c.drawString(40, H - 110,
             "Please complete ALL fields. Incomplete applications will not be processed. "
             "Processing time: 5-10 working days.")

form = c.acroForm
y = H - 150
sections = {0: "1 · Personal details", 6: "2 · Studies", 10: "3 · Accommodation",
            14: "4 · Guarantor"}
for i, f in enumerate(COMPANY["required_fields"]):
    if i in sections:
        y -= 10
        c.setFillColor(ACCENT)
        c.setFont("Helvetica-Bold", 11)
        c.drawString(40, y, sections[i])
        c.setStrokeColor(ACCENT)
        c.setLineWidth(0.8)
        c.line(40, y - 4, W - 40, y - 4)
        y -= 26
    c.setFillColor(black)
    c.setFont("Helvetica", 9.5)
    c.drawString(40, y, f["label"])
    form.textfield(name=f["key"], tooltip=f["label"],
                   x=230, y=y - 6, width=320, height=18,
                   borderWidth=0.5, borderColor=GREY, fillColor=FIELD_BG,
                   textColor=black, fontSize=9)
    y -= 30

c.setFillColor(GREY)
c.setFont("Helvetica-Oblique", 8)
c.drawString(40, 50, "Stadt Zürich · demo form for hackathon purposes · not an official document")
c.setFont("Helvetica", 8)
c.drawString(40, 38, "Signature: ____________________________          Date: ________________")

c.save()
print(f"wrote {out}")
