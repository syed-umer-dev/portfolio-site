"""Build resume.pdf from RESUME.md (plain single-column layout that applicant-tracking systems can read).

Run from the portfolio folder:  python scripts/resume_pdf.py
Needs the Python "markdown" package and Google Chrome.
"""
import os
import re
import subprocess
import tempfile

import markdown

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

src = open(os.path.join(ROOT, "RESUME.md"), encoding="utf-8").read()
# Leave out sections that are still placeholders.
src = re.sub(r"\n## [^\n]+\n\n_To fill in\._\n?", "\n", src)
# Markdown needs a blank line before a list, and a hard break between the two header lines.
src = re.sub(r"(?m)^(?!- )(.+)\n(?=- )", r"\1\n\n", src)
src = src.replace("(UTC+5)\n", "(UTC+5)  \n", 1)
body = markdown.markdown(src)

html = f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>Syed Umer - Resume</title>
<style>
@page {{ size: A4; margin: 11mm 13mm; }}
body {{ font-family: Arial, Helvetica, sans-serif; font-size: 9.6pt; line-height: 1.32; color: #111; margin: 0; }}
h1 {{ font-size: 20pt; margin: 0 0 2pt; }}
h1 + p {{ margin: 0 0 6pt; }}
h2 {{ font-size: 11pt; margin: 8pt 0 3pt; padding-bottom: 2pt; border-bottom: 1.2pt solid #111; }}
p {{ margin: 0 0 5pt; }}
ul {{ margin: 0 0 6pt; padding-left: 15pt; }}
li {{ margin: 0 0 1.5pt; }}
a {{ color: #111; }}
</style></head><body>{body}</body></html>"""

with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as f:
    f.write(html)
    tmp = f.name
out = os.path.join(ROOT, "resume.pdf")
subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
                f"--print-to-pdf={out}", "file:///" + tmp.replace("\\", "/")], check=True,
               capture_output=True, timeout=120)
os.remove(tmp)
print("wrote", out, os.path.getsize(out), "bytes")
