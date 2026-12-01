"""Rafael 20/11/2026: fonte da questão com LINK para a biblioteca e PÁGINA; imagem com FONTE embaixo.
Também carrega biblioteca.js e mostra a Biblioteca em toda matéria que tiver documentos."""
import io, sys
def aplica(t):
    if 'bibLink' in t:
        return t
    a = '<script src="periodos.js'
    assert a in t; t = t.replace(a, '<script src="biblioteca.js?v=20261120"></script>\n' + a, 1)
    a = "const figHtml = "
    assert a in t
    t = t.replace(a, ("const bibLink = q => { if (!q.bib) return ''; const d = (banco().biblioteca || []).find(x => x.id === q.bib); if (!d) return '';"
                      " const url = d.url + (q.pg && /\\.pdf($|#)/i.test(d.url) ? '#page=' + q.pg : '');"
                      " return `<p class=\"fonte bibq\">📚 <a href=\"${esc(url)}\" target=\"_blank\" rel=\"noopener\">Ver na Biblioteca: ${esc(d.t)}${q.pag ? ', p. ' + esc(String(q.pag)) : ''}</a></p>`; };\n") + a, 1)
    a = "${q.img ? figHtml(q.img, q.alt || 'Imagem da questão') : ''}"
    assert a in t
    t = t.replace(a, "${q.img ? figHtml(q.img, q.alt || 'Imagem da questão') + (q.imgf ? `<p class=\"imgfonte\">Imagem: ${esc(q.imgf)}</p>` : '') : ''}", 1)
    a = "${(q.net||q.f)?`<p class=\"fonte\">${q.net?'Questão de pesquisa. ':''}${esc(q.f||'')}</p>`:''}"
    assert a in t
    t = t.replace(a, a + "${bibLink(q)}", 1)
    a = ".retorno .fonte{"
    assert a in t
    t = t.replace(a, ".imgfonte{font-size:12px;color:var(--cinza);margin:4px 0 10px;line-height:1.35}.bibq a{color:var(--cor-escuro,#1E5BD8);font-weight:700}\n" + a, 1)
    return t
if __name__ == '__main__':
    p = sys.argv[1]; t = io.open(p, encoding='utf-8').read()
    io.open(p, 'w', encoding='utf-8', newline='').write(aplica(t)); print('ok', p)
