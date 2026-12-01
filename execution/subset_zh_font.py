"""Subset the decorative brush font to the Chinese characters used in frontend/src.

Usage: python execution/subset_zh_font.py <MaShanZheng.woff2 or .ttf> [output.woff2]
Source font: Ma Shan Zheng (SIL Open Font License 1.1), for example
node_modules/@fontsource/ma-shan-zheng/files/ma-shan-zheng-chinese-simplified-400-normal.woff2 after `npm i -D @fontsource/ma-shan-zheng`.
Needs: pip install fonttools brotli. Re-run whenever a Chinese character is added to the site.
"""
import re
import sys
from pathlib import Path

from fontTools import subset

root = Path(__file__).resolve().parent.parent
source = Path(sys.argv[1])
target = Path(sys.argv[2]) if len(sys.argv) > 2 else root / "frontend/src/assets/fonts/ma-shan-zheng-subset.woff2"

text = "".join(p.read_text(encoding="utf8") for p in (root / "frontend/src").rglob("*") if p.suffix in {".ts", ".tsx", ".css"})
chars = "".join(sorted(set(re.findall(r"[㐀-鿿]", text))))
print(f"{len(chars)} characters")

options = subset.Options()
options.flavor = "woff2"
options.layout_features = ["*"]
font = subset.load_font(str(source), options)
subsetter = subset.Subsetter(options)
subsetter.populate(text=chars)
subsetter.subset(font)
target.parent.mkdir(parents=True, exist_ok=True)
subset.save_font(font, str(target), options)
print(f"wrote {target} ({target.stat().st_size} bytes)")
