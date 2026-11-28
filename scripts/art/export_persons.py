"""Renders all person icons and banners in full size to the Exphil folders, and web-sized copies to the site."""
import os
from PIL import Image
import persons

B = r"C:\Users\henni\OneDrive - Universitetet i Oslo\Prosjekter\IN1020 Hurtig Pensum\Exphil\Podkast"
ICON_DIR = os.path.join(B, "Icon", "Personer")
BAN_DIR = os.path.join(B, "Banner", "Personer")
SITE = r"C:\Users\henni\code\in1020-scroll\public"

os.makedirs(os.path.join(SITE, "personer"), exist_ok=True)
os.makedirs(os.path.join(SITE, "content", "exphil", "personer"), exist_ok=True)
for name in persons.PEOPLE:
    persons.medal(name, 2048, ICON_DIR)
    persons.banner(name, 2400, BAN_DIR)
    pid = name.lower()
    ic = Image.open(os.path.join(ICON_DIR, f"Person_{name}_Ikon.png")).convert("RGBA").resize((256, 256), Image.LANCZOS)
    ic.save(os.path.join(SITE, "personer", f"{pid}.png"), optimize=True)
    bn = Image.open(os.path.join(BAN_DIR, f"Person_{name}_Banner.png")).convert("RGB")
    bn = bn.resize((1000, round(bn.height * 1000 / bn.width)), Image.LANCZOS)
    bn.save(os.path.join(SITE, "content", "exphil", "personer", f"{pid}.webp"), "WEBP", quality=80)
    print(name)
