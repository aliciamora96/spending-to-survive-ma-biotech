"""Build the static site in this folder (what Vercel serves).
  src/components.jsx + src/app.jsx   -> app.js   (React parts: Dashboard + Runway simulator; compiled with esbuild)
  src/template.html                  -> index.html, with these inserted:
      src/teammate.css                 teammate dashboard styles (scoped to .sts)
      src/teammate_flagship.html       teammate "Flagship vs Peers" section
      src/teammate_market.html         teammate "Market Context" section
      src/teammate_explore.html        teammate "Company Explorer" section
  src/teammate.js                    -> teammate.js (teammate charts + embedded data; needs d3)
vendor/react.min.js (React 19, bundled) and vendor/d3.min.js (d3 7.9) are served locally, so the site needs no CDN.
config.js is read as-is, so changing the Tableau link needs no rebuild.
Usage: python3 build.py   (needs Node.js; uses `npx esbuild` if esbuild is not on PATH)"""
import subprocess, shutil, os, math
here = os.path.dirname(os.path.abspath(__file__))
rd = lambda f: open(os.path.join(here, "src", f), encoding="utf-8").read()
esb = shutil.which("esbuild") or os.environ.get("ESBUILD")
src = rd("components.jsx") + rd("app.jsx")
cmd = ([esb] if esb else ["npx", "--yes", "esbuild@0.24.0"]) + ["--loader=jsx", "--minify",
    "--jsx-factory=React.createElement", "--jsx-fragment=React.Fragment", "--target=es2019"]
js = subprocess.run(cmd, input="{\n" + src + "\n}", check=True, capture_output=True, text=True).stdout
open(os.path.join(here, "app.js"), "w", encoding="utf-8").write("/* Compiled from src/ by build.py. Edit the source, not this file. */\n" + js)

def helix(W=1200, H=40, n=48):
    a = [(i * W / n, H / 2 + 14 * math.sin(i / n * math.pi * 6)) for i in range(n + 1)]
    d = lambda pts: "M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in pts)
    lines = "".join(f'<line x1="{x:.1f}" y1="{y:.1f}" x2="{x:.1f}" y2="{H-y:.1f}"/>' for i, (x, y) in enumerate(a) if i % 2 == 0)
    return (f'<svg class="helix" viewBox="0 0 {W} {H}" preserveAspectRatio="none" aria-hidden="true">{lines}'
            f'<path class="h1" d="{d(a)}"/><path class="h2" d="{d([(x, H-y) for x, y in a])}"/></svg>')

html = (rd("template.html")
        .replace("<!--TEAMMATE_CSS-->", "<style>\n" + rd("teammate.css") + "</style>")
        .replace("<!--FLAGSHIP-->", rd("teammate_flagship.html"))
        .replace("<!--MARKET-->", rd("teammate_market.html"))
        .replace("<!--EXPLORE-->", rd("teammate_explore.html"))
        .replace("<!--HELIX-->", helix()))
open(os.path.join(here, "index.html"), "w", encoding="utf-8").write(html)
shutil.copy(os.path.join(here, "src", "teammate.js"), os.path.join(here, "teammate.js"))
# single-file version: everything inlined (opens offline, e.g. by double-click)
one = html
for f in ("config.js", "vendor/react.min.js", "vendor/d3.min.js", "teammate.js", "app.js"):
    one = one.replace('<script src="%s"></script>' % f, "<script>\n" + open(os.path.join(here, f), encoding="utf-8").read().replace("</script", "<\\/script") + "\n</script>")
open(os.path.join(here, "spending_to_survive_standalone.html"), "w", encoding="utf-8").write(one)
print("Built site (app.js %d KB, index.html %d KB)" % (len(js.encode()) // 1024, len(html.encode()) // 1024))
