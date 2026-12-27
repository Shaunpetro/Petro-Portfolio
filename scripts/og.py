# scripts/og.py: builds public/og.png (link preview) from the wordmark. Run: python3 scripts/og.py
from PIL import Image
card = Image.new('RGBA', (1200, 630), 'white')
mark = Image.open('public/petro-wordmark.png').convert('RGBA')
mark = mark.resize((900, round(900 * mark.height / mark.width)))
card.alpha_composite(mark, ((1200 - mark.width) // 2, (630 - mark.height) // 2))
card.convert('RGB').save('public/og.png', optimize=True)
