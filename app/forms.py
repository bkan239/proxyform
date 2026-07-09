"""Fill AcroForm PDFs with collected field values."""
import os
from typing import Dict

from pypdf import PdfReader, PdfWriter
from pypdf.generic import BooleanObject, NameObject

OUT_DIR = "out"


def fill_pdf(template_path: str, values: Dict[str, str], out_name: str) -> str:
    os.makedirs(OUT_DIR, exist_ok=True)
    reader = PdfReader(template_path)
    writer = PdfWriter()
    writer.append(reader)
    field_names = set((reader.get_fields() or {}).keys())
    usable = {k: str(v) for k, v in values.items() if k in field_names and v}
    for page in writer.pages:
        writer.update_page_form_field_values(page, usable, auto_regenerate=False)
    root = writer._root_object
    if "/AcroForm" in root:
        acro = root["/AcroForm"]
        if "/XFA" in acro:
            del acro["/XFA"]
        acro[NameObject("/NeedAppearances")] = BooleanObject(True)
    out_path = os.path.join(OUT_DIR, out_name)
    with open(out_path, "wb") as f:
        writer.write(f)
    return out_path
