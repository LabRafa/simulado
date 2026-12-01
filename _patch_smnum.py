import io,sys
OLD="""  const marca = q.sm2 ? '<p class="nota-sm2">(questão do simulado 2)</p>' : q.sm1 ? '<p class="nota-sm1">(questão do simulado 1)</p>' : q.sm1par ? '<p class="nota-par">(semelhante à do SM1)</p>' : '';"""
NEW="""  const nSM = k => { const l = banco().q.filter(x => x[k]).map(x => x.id).sort((a,b)=>a.localeCompare(b,'pt',{numeric:true})); const i = l.indexOf(q.id); return i >= 0 ? (i+1) + ' ' : ''; };
  const marca = q.sm2 ? `<p class="nota-sm2">(questão ${nSM('sm2')}do simulado 2)</p>` : q.sm1 ? `<p class="nota-sm1">(questão ${nSM('sm1')}do simulado 1)</p>` : q.sm1par ? `<p class="nota-par">(semelhante à questão ${typeof q.sm1par === 'number' ? q.sm1par + ' ' : ''}do simulado 1)</p>` : '';"""
def aplica(t):
    if "nSM = k" not in t:
        assert OLD in t; t=t.replace(OLD,NEW,1)
    if 'sm-numeros.js' not in t:
        a='<script src="revisao-sm1-inter.js'; assert a in t
        t=t.replace(a,'<script src="sm-numeros.js?v=202611220050"></script>\n'+a,1)
    return t
p=sys.argv[1];t=io.open(p,encoding='utf-8').read();io.open(p,'w',encoding='utf-8',newline='').write(aplica(t));print('ok',p)
