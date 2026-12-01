import io,sys
def aplica(t):
    a='<b>Fazer simulado</b><small>10 questões sorteadas, nota de 0 a 1</small>'
    if a in t: t=t.replace(a,"<b>${esc(window.rotuloTreino ? rotuloTreino(MAT) : 'Fazer simulado')}</b><small>10 questões sorteadas, nota de 0 a 1</small>",1)
    if 'proximas-provas.js' not in t:
        b='<script src="estudo-dirigido-bases.js'; assert b in t
        t=t.replace(b,'<script src="proximas-provas.js?v=202611221315"></script>\n'+b,1)
    return t
p=sys.argv[1];t=io.open(p,encoding='utf-8').read();io.open(p,'w',encoding='utf-8',newline='').write(aplica(t));print('ok',p)
