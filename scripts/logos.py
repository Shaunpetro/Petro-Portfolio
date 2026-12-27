# remove the green screen: artwork edges are maroon on green, so un-mix along that line
from PIL import Image
for src, out in (('Petro-logo','petro-wordmark'), ('Petro-logo-icon','petro-icon')):
    im = Image.open(f'/mnt/user-data/uploads/{src}.png').convert('RGBA')
    px = list(im.getdata()); w, h = im.size
    key = px[w*3+3][:3] if out == 'petro-wordmark' else (0,154,50)
    ink = (93,28,37); v = [a-b for a, b in zip(ink, key)]; L = sum(x*x for x in v); res = []
    for p in px:
        d = [p[i]-key[i] for i in range(3)]
        t = max(0, min(1, sum(a*b for a, b in zip(d, v))/L))
        off = sum((d[i]-t*v[i])**2 for i in range(3))
        if off < 900: res.append((*ink, int(255*max(0, min(1, (t-.04)/.92)))))
        else: res.append(p)
    im.putdata(res); im.save(f'public/{out}.png', optimize=True); print(out, key, im.size)
