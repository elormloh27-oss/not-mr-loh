from PIL import Image, ImageDraw
import pathlib, base64, io

SRC = pathlib.Path(__file__).parent / "assets" / "instagram" / "profile.jpg"
OUT = SRC.parent
img = Image.open(SRC).convert("RGB")

# circular version (transparent corners) for favicon/ico
def circ(size):
    base = img.resize((size, size))
    mask = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(mask)
    d.ellipse((0, 0, size, size), fill=255)
    out = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    out.paste(base, (0, 0), mask)
    return out

circ(256).save(OUT / "favicon-256.png")
img.resize((32, 32)).save(OUT / "favicon-32.png")
# ICO with circular alpha
circ(256).save(OUT / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
# Apple touch icon: full square (iOS applies its own rounding)
img.resize((180, 180)).save(OUT / "apple-touch-icon.png")

# SVG favicon: embedded 256px jpeg, clipped to a circle
buf = io.BytesIO()
img.resize((256, 256)).save(buf, format="JPEG", quality=82)
b64 = base64.b64encode(buf.getvalue()).decode()
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><clipPath id="c"><circle cx="128" cy="128" r="128"/></clipPath></defs><g clip-path="url(#c)"><image width="256" height="256" href="data:image/jpeg;base64,{b64}"/></g></svg>'''
(OUT / "favicon.svg").write_text(svg, encoding="utf-8")

# WhatsApp / social share image 1200x630: face-biased crop of the square photo
w, h = img.size
crop_h = int(w * 630 / 1200)
top = max(0, int(h * 0.08))
share = img.crop((0, top, w, top + crop_h)).resize((1200, 630))
share.save(OUT / "share.jpg", quality=88)
print("icons + share image written")
for n in ["favicon.svg", "favicon.ico", "favicon-32.png", "apple-touch-icon.png", "share.jpg"]:
    p = OUT / n
    print(n, p.stat().st_size // 1024, "KB")
