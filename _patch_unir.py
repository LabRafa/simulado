import io,sys
def aplica(t):
    if 'unir-bases.js' in t: return t
    a='<script src="biblioteca.js'
    assert a in t
    return t.replace(a,'<script src="unir-bases.js?v=202611220045"></script>\n'+a,1)
p=sys.argv[1];t=io.open(p,encoding='utf-8').read();io.open(p,'w',encoding='utf-8',newline='').write(aplica(t));print('ok',p)
