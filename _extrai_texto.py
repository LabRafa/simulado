"""Extrai o TEXTO dos documentos da biblioteca para o modo leitura (Kindle) do site (Rafael, 20/11/2026).
Só texto: sem imagem (o manual da SMS-SP permite reproduzir o texto citando a fonte; as fotos não).
Saída: biblioteca/<nome>.json = {"titulo", "fonte", "paginas": [{"pg": n_pdf, "imp": "pag impressa", "p": [parágrafos]}]}"""
import json, re, sys
import pymupdf
DOCS = [
 (r'C:\Users\rafar\Faculdade\estudo\estomatologia\fontes\estomatologia-atencao-basica-SMS-SP-2017.pdf', 'biblioteca/manual-estomato-sp.json',
  'Estomatologia para Clínicos da Atenção Básica do Município de São Paulo', 'Secretaria Municipal da Saúde de São Paulo, 2017. Reprodução do texto permitida citando a fonte, sem fins comerciais. Fotos não reproduzidas (termo de uso de imagem).'),
 ('biblioteca/plano-de-ensino-bases-ARA4190.pdf', 'biblioteca/plano-de-ensino-bases-ARA4190.json', 'Plano de ensino: Bases Morfológicas da Odontologia (ARA4190)', 'Estácio'),
 ('biblioteca/plano-de-ensino-interacoes-ARA4380.pdf', 'biblioteca/plano-de-ensino-interacoes-ARA4380.json', 'Plano de ensino: Interações Biológicas e Patológicas (ARA4380)', 'Estácio'),
 ('biblioteca/plano-de-ensino-farmaco-ARA4314.pdf', 'biblioteca/plano-de-ensino-farmaco-ARA4314.json', 'Plano de ensino: Farmacologia e Anestesiologia Odontológica (ARA4314)', 'Estácio'),
 ('biblioteca/treino-av-bases-e-interacoes.pdf', 'biblioteca/treino-av-bases-e-interacoes.json', 'Treino para a AV: Bases e Interações', 'Mônica, 19/11/2026'),
 ('biblioteca/codigo-de-etica-odontologica-cfo-118-2012.pdf', 'biblioteca/codigo-de-etica-odontologica-cfo-118-2012.json', 'Código de Ética Odontológica (CFO-118/2012)', 'Conselho Federal de Odontologia'),
]
def limpa(s):
    s = s.replace('\u00ad', '').replace('\u2010', '-')
    s = re.sub(r'-\n(?=[a-zà-ú])', '', s)       # hifenização no fim da linha
    s = re.sub(r'\s*\n\s*', ' ', s)
    return re.sub(r'\s{2,}', ' ', s).strip()
for src, out, titulo, fonte in DOCS:
    d = pymupdf.open(src); pags = []
    for i, page in enumerate(d):
        blocos = [b for b in page.get_text('blocks', sort=True) if b[6] == 0]
        paras, imp = [], ''
        for b in blocos:
            t = limpa(b[4])
            if not t: continue
            if re.fullmatch(r'\d{1,3}', t):
                imp = imp or t; continue
            paras.append(t)
        junt = []
        for t in paras:
            novo = (not junt or re.match(r'^(Figura|Tabela|Quadro)\s*\d', t) or re.match(r'^(Figura|Tabela|Quadro)\s*\d', junt[-1])
                    or (re.search(r'[.:;!?]$', junt[-1]) and re.match(r'^[A-ZÀ-Ú0-9•\-–]', t)) or re.match(r'^(\d+(\.\d+)*\s|[•\-–]\s)', t))
            if novo: junt.append(t)
            else: junt[-1] = (junt[-1] + ' ' + t).strip()
        paras = junt
        if paras:
            pags.append({'pg': i + 1, 'imp': imp, 'p': paras})
    json.dump({'titulo': titulo, 'fonte': fonte, 'paginas': pags}, open(out, 'w', encoding='utf-8'), ensure_ascii=False)
    print(out, len(pags), 'páginas')
