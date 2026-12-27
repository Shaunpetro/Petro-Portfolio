from PIL import Image, ImageFilter
U='/mnt/user-data/uploads/'
def load(n): 
    im=Image.open(U+n).convert('RGB'); print(n, im.size); return im
def save(im,name): im.thumbnail((1400,1400)); im.save(f'public/work/{name}.webp',quality=82)
a=load('1798390870750_image.png'); w,h=a.size; k=w/1600
def blur(box):
    b=tuple(int(v*k) for v in box); a.paste(a.crop(b).filter(ImageFilter.GaussianBlur(9*k)),b)
blur((596,55,700,85)); blur((96,118,240,158))
for y in (253,320,387,454,521,588,655):
    blur((88,y+15,460,y+31))              # issue and expiry dates
blur((88,650,460,670))                    # street address
for y in (268,669): blur((600,y-14,706,y+14))  # expiry warnings
save(a.crop((0,0,int(802*k),h)),'ums')
b=load('1798390892023_image.png'); w,h=b.size; save(b.crop((0,int(h*.047),w,int(h*.975))),'isentinel')
save(load('1798390945127_image.png'),'vsc'); save(load('1798390982793_image.png'),'cherrie')

v=load('1798391422263_image.png'); k=v.size[0]/1600
for bx in ((95,520,445,568),(995,492,1370,540),(1405,480,1600,515),(690,468,752,548),(1385,1140,1520,1200)):
    t=tuple(int(n*k) for n in bx); v.paste(v.crop(t).filter(ImageFilter.GaussianBlur(10*k)),t)
save(v,'vsc-office')
for f,n in (('front_desk.png','kingday'),('1798391216880_image.png','molefi'),('Elixir-Solutions-logo-mock1.png','elixir'),('PG_mock2.png','philgood'),('thwala_Logo_sm.png','thwala')): save(load(f),n)
