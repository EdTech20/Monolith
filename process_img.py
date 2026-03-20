try:
    from PIL import Image
except ImportError:
    import os
    os.system('pip3 install Pillow')
    from PIL import Image

img = Image.open("public/hero-asset.png").convert("RGBA")
datas = img.getdata()
newData = []
for r, g, b, a in datas:
    brightness = max(r, g, b)
    if brightness > 0:
        factor = 255.0 / brightness
        newData.append((int(r * factor), int(g * factor), int(b * factor), brightness))
    else:
        newData.append((0, 0, 0, 0))

img.putdata(newData)
img.save("public/hero-asset.png", "PNG")
print("Image processed successfully.")
