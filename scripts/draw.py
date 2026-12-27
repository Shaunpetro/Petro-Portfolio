# scripts/draw.py: isometric reception, laid out from the owner's reference image
U, C = 36, 0.8660254
W, H, T = 10, 8.2, 0.55
o = []
def iso(x, y, z): return f'{(x-y)*C*U:.1f} {((x+y)/2-z)*U:.1f}'
def path(d, fill=True, w=1.4):
    o.append(f'<path class="draw" pathLength="1" stroke-width="{w}" fill-rule="evenodd" {"" if fill else "fill=\"none\""} d="{d}"/>')
def D(pts, close=True): return 'M' + 'L'.join(iso(*p) for p in pts) + ('Z' if close else '')
def poly(*pts, **k): path(D(pts), **k)
def line(*pts, w=1): path(D(pts, False), False, w)
def box(x, y, z, a, b, c):
    X, Y, Z = x+a, y+b, z+c
    poly((x,y,Z),(X,y,Z),(X,Y,Z),(x,Y,Z)); poly((x,Y,z),(X,Y,z),(X,Y,Z),(x,Y,Z)); poly((X,y,z),(X,Y,z),(X,Y,Z),(X,y,Z))

# room shell with thickness
poly((0,0,0),(W,0,0),(W,W,0),(0,W,0))
poly((0,0,0),(0,W,0),(0,W,H),(0,0,H)); poly((0,0,0),(W,0,0),(W,0,H),(0,0,H))
poly((0,0,H),(0,W,H),(-T,W,H),(-T,-T,H),(W,-T,H),(W,0,H))
poly((-T,W,-T),(0,W,-T),(0,W,H),(-T,W,H)); poly((W,-T,-T),(W,0,-T),(W,0,H),(W,-T,H))
poly((0,W,-T),(W,W,-T),(W,W,0),(0,W,0)); poly((W,0,-T),(W,W,-T),(W,W,0),(W,0,0))

# three posters on the left wall; u runs left to right, v top to bottom
for n, y0 in enumerate((9.0, 6.2, 3.4)):
    q = lambda u, v, x=.12: (x, y0 - u*2.4, 6.4 - v*3.4)
    rect = lambda u, v, a, b: poly(q(u,v), q(u+a,v), q(u+a,v+b), q(u,v+b), w=1)
    poly(q(0,0,0), q(1,0,0), q(1,0), q(0,0)); poly(q(1,0,0), q(1,1,0), q(1,1), q(1,0))
    rect(0,0,1,1); rect(.07,.05,.86,.9)
    if n == 0:  # logo construction sheet
        for v in (.2,.4,.55,.72,.8): line(q(.12,v), q(.88,v), w=.5)
        for u in (.3,.5,.7): line(q(u,.1), q(u,.88), w=.5)
        line(q(.38,.55),q(.38,.2),q(.62,.2),q(.7,.3),q(.62,.42),q(.38,.42), w=2)
    elif n == 1:  # poster layout
        for v in (.14,.2,.64,.71,.78,.85): line(q(.16,v), q(.62 if v < .6 else .84,v))
        poly(q(.5,.32),q(.66,.3),q(.56,.54),q(.42,.55)); line(q(.2,.52),q(.34,.34),q(.36,.52),q(.2,.52))
    else:  # stationery set
        rect(.14,.12,.2,.12); rect(.14,.3,.2,.2); rect(.48,.12,.38,.4); rect(.2,.62,.45,.24)
        line(q(.2,.62),q(.42,.76),q(.65,.62))
        for v in (.18,.25,.32,.39): line(q(.54,v), q(.8,v))

# raised PPM on the right wall
P = [[(0,0),(0,2.1),(.95,2.1),(1.3,1.95),(1.45,1.55),(1.3,1.1),(.95,.95),(.45,.95),(.45,0)],
     [(.45,1.35),(.9,1.35),(1.02,1.53),(.9,1.7),(.45,1.7)]]
M = [[(0,0),(0,2.1),(.42,2.1),(.85,1.15),(1.28,2.1),(1.7,2.1),(1.7,0),(1.28,0),(1.28,1.25),(.85,.4),(.42,1.25),(.42,0)]]
for x0, shape in ((2.2,P),(3.9,P),(5.6,M)):
    at = lambda p, y: (x0+p[0], y, 3.6+p[1])
    quads = [[at(a,.08), at(b,.08), at(b,.45), at(a,.45)] for r in shape for a, b in zip(r, r[1:]+r[:1])]
    for qd in sorted(quads, key=lambda s: sum(x+y+z for x,y,z in s)): poly(*qd, w=1)
    path(''.join(D([at(p,.45) for p in r]) for r in shape), w=1.8)

# plant
box(8.3,.6,0, 1.35,1.35,1.5); poly((8.45,.75,1.5),(9.5,.75,1.5),(9.5,1.8,1.5),(8.45,1.8,1.5))
import math
bx, by = map(float, iso(8.97,1.27,1.5).split())
for dx, h in ((-30,62),(2,92),(26,70)):
    path(f'M{bx} {by}Q{bx+dx*.2} {by-h*.6} {bx+dx} {by-h}', False)
    for k in (.45,.65,.85,1):
        x, y = bx+dx*k*k, by-h*k
        for s in (-1,1) if k < 1 else (0,):
            ex, ey = x+s*17, y-(12 if s else 20)
            path(f'M{x:.1f} {y:.1f}Q{(x+ex)/2-6:.1f} {(y+ey)/2-4:.1f} {ex:.1f} {ey:.1f}Q{(x+ex)/2+6:.1f} {(y+ey)/2+4:.1f} {x:.1f} {y:.1f}Z', w=1)

# reception desk, panelled front
box(1.9,3.6,0, 6.6,2.2,2.45); box(1.8,3.5,2.45, 6.8,2.4,.25)
for i in range(1,7):
    x = 1.9 + i*6.6/7
    line((x-.05,5.8,.2),(x-.05,5.8,2.4)); line((x+.05,5.8,.2),(x+.05,5.8,2.4))
# monitor, keyboard, books, pens
box(4.6,3.9,2.7, .9,.6,.08); box(4.95,4.05,2.78, .2,.15,.6); box(3.6,4.15,3.3, 2.9,.18,1.95)
s = lambda u, v: (3.6+u*2.9, 4.34, 5.25-v*1.95)
for u,v,a,b in ((.05,.07,.9,.84),(.09,.14,.46,.16),(.09,.38,.13,.34),(.25,.38,.13,.34),(.41,.38,.13,.34)):
    poly(s(u,v), s(u+a,v), s(u+a,v+b), s(u,v+b), w=.8)
for i in range(8): line(s(.62,.16+i*.085), s(.9 - (i%3)*.07,.16+i*.085), w=.8)
box(3.7,4.9,2.7, 1.9,.6,.1)
for i in range(1,4): line((3.8,4.9+i*.15,2.8),(5.5,4.9+i*.15,2.8), w=.6)
for i in range(3): box(6.3,4.5,2.7+i*.13, 1.1,.8,.1)
box(7.75,4.75,2.7, .35,.35,.55)
for dx, dz in ((0,1.15),(.15,1.3),(.3,1.05)): line((7.8+dx,4.95,3.25),(7.75+dx*1.3,4.95,2.7+dz), w=1.6)

# tender binders
for i in range(3):
    x = .35+i*.68
    box(x,8.0,0, .55,1.4,2.3)
    poly((x+.1,9.4,.9),(x+.45,9.4,.9),(x+.45,9.4,1.85),(x+.1,9.4,1.85), w=.8)
    cx, cy = iso(x+.27,9.4,.45).split(); o.append(f'<circle class="draw" pathLength="1" cx="{cx}" cy="{cy}" r="3.5"/>')

# sofa facing the desk: legs, back, arms, seat, cushions, then the rear panel
def leg(x,y): box(x,y,0, .16,.16,.45)
leg(2.9,8.0); leg(7.3,8.0); leg(2.9,9.4); leg(7.3,9.4)
box(2.8,7.8,.45, 4.8,1.4,.7)
box(2.8,7.8,1.15, .45,1.4,.75)
for x in (3.3,5.25): box(x,7.85,1.15, 1.9,1.35,.35)
for x in (3.3,5.25): box(x,8.8,1.5, 1.9,.4,.85)
box(7.15,7.8,1.15, .45,1.4,.75); box(2.8,9.2,.45, 4.8,.45,1.6)

def label(x1,y1,x2,y2,tx,ty,text,anchor='start'):
    X, Y = 576, 401
    o.append(f'<g class="lbl"><path fill="none" stroke-width="1" d="M{x1-X} {y1-Y}L{x2-X} {y2-Y}"/><text x="{tx-X}" y="{ty-Y}" text-anchor="{anchor}" stroke="none" fill="var(--text,#101a2e)">{text}</text></g>')
label(744,273,852,195,860,199,'Signage'); label(285,405,210,448,204,454,'Print and posters','end')
label(308,593,232,634,225,643,'Tender files','end'); label(862,494,950,446,958,449,'Interior')
label(702,611,803,713,810,720,'Software and desk')
open('src/assets/reception.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-560 -345 1020 740" font-family="sans-serif" font-size="17" fill="var(--bg,#fff)" stroke="var(--accent,#6e1e33)" stroke-linejoin="round" stroke-linecap="round" role="img" aria-label="Line drawing of a reception with posters, raised PPM sign, desk with computer, sofa, plant and tender files">' + ''.join(o) + '</svg>')
