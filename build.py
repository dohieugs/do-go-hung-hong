# Ghép index.template.html + styles.css + script.js + data/products.json thành index.html (1 tệp chạy độc lập).
# Chạy: python build.py
import io, pathlib
r = pathlib.Path(__file__).parent
rd = lambda p: (r / p).read_text(encoding="utf-8")
js = rd("script.js")
assert "</script" not in js.lower()
html = rd("index.template.html")
html = html.replace("/*@CSS@*/", rd("styles.css")).replace("/*@DATA@*/", rd("data/products.json").replace("</", "<\\/")).replace("/*@JS@*/", js)
(r / "index.html").write_text(html, encoding="utf-8", newline="\n")
print("OK index.html", len(html), "bytes")
