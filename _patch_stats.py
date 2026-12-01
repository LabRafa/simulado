"""Rafael 20/11/2026: cada matéria mostra a DATA da última atualização, o TOTAL de questões e a % que o aluno já fez.
Aplica no index.html (cópia de trabalho) e devolve o texto para a versão a publicar."""
import io, sys

ATUAL = "const ATUALIZADO = { bases: '19/11/2026', carie: '11/11/2026', inter: '20/11/2026', farmaco: '12/11/2026', imagino: '11/11/2026', legal: '13/11/2026', estomato: '12/11/2026', cabeca: '11/11/2026' }; /* Rafael 20/11: data em que cada matéria ganhou questões; atualizar ao mexer no banco */\n"
FUNC = ("const progressoDe = id => { const b = BANCOS[id]; const qs = (b && b.q) || []; if (!qs.length) return null;"
        " const v = new Set(ler('jogo-vistas-'+id, [])); const feitas = qs.filter(q => v.has(q.id)).length;"
        " return { total: qs.length, feitas, pct: Math.floor(feitas * 100 / qs.length), data: (b.atualizadoEm || ATUALIZADO[id] || '') }; };\n")
CSS = (".mat .st{display:flex;align-items:center;gap:8px;margin-top:6px;font-size:13px;color:var(--cinza)}"
       ".mat .st i{flex:0 0 64px;height:6px;border-radius:3px;background:var(--linha);overflow:hidden}"
       ".mat .st i b{display:block;height:100%;background:var(--c);font-size:0}"
       ".cabeca .stat{color:var(--cinza);font-size:14px;margin:8px 0 0}"
       ".cabeca .stat .barra{display:block;height:8px;border-radius:4px;background:var(--linha);margin-top:6px;max-width:320px;overflow:hidden}"
       ".cabeca .stat .barra b{display:block;height:100%;background:var(--cor)}\n")

def aplica(t):
    if 'progressoDe' in t:
        return t
    a = "const visivel = m =>"
    assert a in t; t = t.replace(a, ATUAL + FUNC + a, 1)
    a = ".mat .nota{"
    assert a in t; t = t.replace(a, CSS + a, 1)
    # cartão da tela inicial
    a = "<small>${esc(sub)}</small></span>"
    assert a in t
    t = t.replace(a, "<small>${esc(sub)}</small>${(p => p ? `<small class=\"st\"><i><b style=\"width:${p.pct}%\">.</b></i>${p.total} questões · ${p.pct}% feito${p.data ? ' · atualizada ' + p.data.slice(0,5) : ''}</small>` : '')(progressoDe(m.id))}</span>", 1)
    # cabeçalho da matéria
    a = "${b.proxima ? `<p class=\"quando\">${esc(b.proxima)}</p>` : ''}\n  </header>"
    assert a in t, 'cabeca'
    t = t.replace(a, "${b.proxima ? `<p class=\"quando\">${esc(b.proxima)}</p>` : ''}\n    ${(p => p ? `<p class=\"stat\">${p.data ? 'Atualizada em ' + p.data + ' · ' : ''}${p.total} questões · você já fez ${p.feitas} (${p.pct}%)<span class=\"barra\"><b style=\"width:${p.pct}%\"></b></span></p>` : '')(progressoDe(MAT))}\n  </header>", 1)
    return t

if __name__ == '__main__':
    p = sys.argv[1]
    t = io.open(p, encoding='utf-8').read()
    io.open(p, 'w', encoding='utf-8', newline='').write(aplica(t))
    print('ok', p)
