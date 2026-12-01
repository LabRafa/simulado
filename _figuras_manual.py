"""Recorta as FIGURAS ORIGINAIS do manual SMS-SP 2017 (ordem do Rafael, 20/11/2026: 'pega as originais').
Para cada legenda 'Figura N', junta as imagens da página entre a legenda anterior e ela (ou logo abaixo) e salva img/estomato/manual/figNN.jpg.
Saída também: biblioteca/manual-estomato-sp-figuras.json {N: {img, pg}}"""
import pymupdf, re, json
SRC = r'C:\Users\rafar\Faculdade\estudo\estomatologia\fontes\estomatologia-atencao-basica-SMS-SP-2017.pdf'
d = pymupdf.open(SRC); out = {}
for pno, page in enumerate(d):
    imgs = []
    for b in page.get_text('dict')['blocks']:
        if b['type'] == 1:
            r = pymupdf.Rect(b['bbox'])
            if r.width > 40 and r.height > 40: imgs.append(r)
    for info in page.get_images(full=True):
        for r in page.get_image_rects(info[0]):
            if r.width > 40 and r.height > 40 and not any(abs(r.x0-i.x0)<2 and abs(r.y0-i.y0)<2 for i in imgs): imgs.append(r)
    caps = []
    for b in page.get_text('blocks'):
        m = re.match(r'\s*Fig(?:ura)?\.?\s*(\d+)', b[4])
        if m and b[6] == 0: caps.append((int(m.group(1)), pymupdf.Rect(b[:4])))
    if not caps or not imgs: continue
    caps.sort(key=lambda c: c[1].y0)
    usados = set(); topo = 0
    for n, cr in caps:
        livres = [(k, i) for k, i in enumerate(imgs) if k not in usados]
        def xov(i): return min(i.x1, cr.x1 + 30) - max(i.x0, cr.x0 - 30) > 0
        acima = [i for k, i in livres if i.y0 < cr.y0 + 2 and i.y1 <= cr.y1 + 2 and i.y0 >= topo - 4]
        if len(caps) > 1 and any(xov(i) for i in acima): acima = [i for i in acima if xov(i)]
        if not acima:
            abaixo = sorted([i for k, i in livres if i.y0 >= cr.y1 - 8], key=lambda i: i.y0)
            acima = abaixo[:1]
        if not acima: continue
        for i in acima: usados.add(next(k for k, j in enumerate(imgs) if j is i))
        clip = pymupdf.Rect(acima[0])
        for i in acima[1:]: clip |= i
        clip &= page.rect
        pix = page.get_pixmap(clip=clip, dpi=130)
        nome = f'img/estomato/manual/fig{n:02d}.jpg'
        pix.save(nome, jpg_quality=82)
        out[str(n)] = {'img': nome, 'pg': pno + 1, 'w': pix.width, 'h': pix.height}
        if not any(abs(c[1].y0 - cr.y0) < 4 for c in caps if c[0] != n): topo = cr.y1
json.dump(out, open('biblioteca/manual-estomato-sp-figuras.json', 'w', encoding='utf-8'), ensure_ascii=False)
print(len(out), 'figuras', sorted(map(int, out))[:80])
