import io,sys
def aplica(t):
    a="  if (m.sm1todo || m.sm2todo) return pool.map(q => ({q, ordem:[0,1,2,3,4]}));"
    if "m.todas" not in t:
        assert a in t
        t=t.replace(a,a+"\n  if (m.todas) return mistura(pool).map(q => ({q, ordem: (q.fixa || q.af) ? [0,1,2,3,4] : mistura([0,1,2,3,4])})); /* Rafael 22/11: modo que traz TODAS as questões (estudo dirigido) */",1)
    t=t.replace('estudo-dirigido-bases.js?v=202611221300','estudo-dirigido-bases.js?v=202611221316')
    return t
p=sys.argv[1];t=io.open(p,encoding='utf-8').read();io.open(p,'w',encoding='utf-8',newline='').write(aplica(t));print('ok',p)
