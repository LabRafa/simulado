"""Rafael 20/11/2026: leitura estilo Kindle com balões. Tags + rótulo da fonte do balão."""
import io, sys, re
def aplica(t):
    t = re.sub(r'<script src="biblioteca\.js\?v=\d+"></script>', '<script src="biblioteca.js?v=202611210100"></script>', t)
    t = re.sub(r'<script src="leitor-pdf\.js\?v=\d+"></script>', '<script src="leitor-pdf.js?v=202611210100"></script>', t)
    if 'glossario-estomato.js' not in t:
        t = t.replace('<script src="biblioteca.js?v=202611210100"></script>', '<script src="biblioteca.js?v=202611210100"></script>\n<script src="glossario-estomato.js?v=202611202240"></script>', 1)
    a = "(v.fonte ? '<p class=\"glfonte\">Imagem: ' + esc(v.fonte)"
    if a in t: t = t.replace(a, "(v.fonte ? '<p class=\"glfonte\">' + (imgs.length ? 'Imagem: ' : 'Fonte: ') + esc(v.fonte)", 1)
    assert 'glossario-estomato.js' in t and 'leitor-pdf.js?v=202611210100' in t and "'Fonte: '" in t
    return t
if __name__ == '__main__':
    p = sys.argv[1]; t = io.open(p, encoding='utf-8').read()
    io.open(p, 'w', encoding='utf-8', newline='').write(aplica(t)); print('ok', p)
