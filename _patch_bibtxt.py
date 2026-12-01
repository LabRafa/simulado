import io,sys
def aplica(t):
    a="${b.biblioteca.length} documentos oficiais pra ler na íntegra"
    if a in t: t=t.replace(a,"${b.biblioteca.length} ${MAT==='legal'?'documentos oficiais':'livros e estudos'} pra ler na íntegra",1)
    a="${esc(b.materia)}: os documentos oficiais citados nas questões, na íntegra."
    if a in t: t=t.replace(a,"${esc(b.materia)}: ${MAT==='legal'?'os documentos oficiais':'os livros e estudos'} citados nas questões, na íntegra.",1)
    t=t.replace('biblioteca.js?v=202611210010','biblioteca.js?v=202611220100')
    return t
p=sys.argv[1];t=io.open(p,encoding='utf-8').read();io.open(p,'w',encoding='utf-8',newline='').write(aplica(t));print('ok',p)
