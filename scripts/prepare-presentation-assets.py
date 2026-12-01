"""Extract project evidence from supplied decks without altering source files."""
from pathlib import Path
from zipfile import ZipFile
import posixpath
import shutil
from lxml import etree
import fitz

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "research"
DOWNLOADS = Path.home() / "Downloads"
NS = {"a": "http://schemas.openxmlformats.org/drawingml/2006/main",
      "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships"}

def extract(deck, slide, image, name):
    with ZipFile(DOWNLOADS / deck) as archive:
        root = etree.fromstring(archive.read(f"ppt/slides/slide{slide}.xml"))
        rels = etree.fromstring(archive.read(f"ppt/slides/_rels/slide{slide}.xml.rels"))
        targets = {r.get("Id"): posixpath.normpath("ppt/slides/" + r.get("Target")) for r in rels}
        blip = root.xpath("//a:blip", namespaces=NS)[image]
        target = targets[blip.get("{" + NS["r"] + "}embed")]
        (OUT / name).write_bytes(archive.read(target))

for slide, image, name in [(1, 5, "activerec-interface.png"), (1, 4, "activerec-training.png")]:
    extract("6242poster (1).pptx", slide, image, name)
for slide, name in [(4, "epidemic-concept.png"), (7, "epidemic-start.png"),
                    (8, "epidemic-lockdown.png"), (9, "epidemic-later.png"),
                    (10, "epidemic-comparison.jpg"), (11, "epidemic-incidence.jpg")]:
    extract("6730 Final Presentation.pptx", slide, 0, name)
extract("7643 ppt.pptx", 17, 0, "policymind-workflow.png")
extract("Final Presentation.pptx", 11, 0, "acoustics-grasshopper.png")
extract("Final Presentation.pptx", 16, 0, "acoustics-carpet-brick.png")
extract("Final Presentation.pptx", 16, 3, "acoustics-wood-brick.png")
extract("Fomite Group Final Presentation.pptx", 6, 0, "fomite-workflow.jpg")

for pdf, page, name in [("6242poster (1).pdf", 1, "activerec-poster.jpg"),
                        ("7643 ppt.pdf", 12, "policymind-evaluation.jpg"),
                        ("7643 ppt.pdf", 5, "policymind-methodology.jpg"),
                        ("Fomite Group Final Presentation.pdf", 11, "fomite-scenarios.jpg")]:
    doc = fitz.open(Path("/tmp/academic-deck-pdfs") / pdf)
    p = doc[page - 1]
    p.get_pixmap(matrix=fitz.Matrix(1600 / p.rect.width, 1600 / p.rect.width)).save(OUT / name, jpg_quality=90)

shutil.copyfile(DOWNLOADS / "CSE6242___Final_Report.pdf", OUT / "activerec-report.pdf")
