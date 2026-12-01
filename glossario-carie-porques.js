/* Cárie: termos novos usados nos porquês (25/11/2026). Carregar DEPOIS dos outros glossários da matéria.
   Só entra termo que ainda não existe. Imagens: Wikimedia Commons por link direto (licença livre; crédito no fonte). */
(function () {
  var B = window.BANCOS && window.BANCOS.carie; if (!B) return;
  B.glossario = B.glossario || {};
  var NOVOS = {
    "glicosiltransferase": { d: "Enzima do S. mutans (GTF) que quebra a sacarose e encadeia as glicoses em glucanos, a 'cola' que prende as bactérias ao dente e engrossa o biofilme. Só funciona com sacarose, por isso esse açúcar é o mais cariogênico. Ex.: quem adoça o café com sacarose o dia todo dá matéria-prima para a GTF fazer um biofilme grosso e pegajoso.",
      fonte: "Marsh & Martin, Microbiologia Oral; imagem: Reyesangel3, CC BY-SA 3.0 (Wikimedia Commons, Glucansucrase in Streptococcus mutans.png)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/c/cf/Glucansucrase_in_Streptococcus_mutans.png"], legs: ["Estrutura da glicosiltransferase (glucansucrase) do Streptococcus mutans, a enzima que transforma sacarose em glucano."], alts: ["Modelo colorido da proteína glucansucrase"] },
    "prismas do esmalte": { d: "Bastões longos de cristais de hidroxiapatita que atravessam o esmalte da junção amelodentinária até a superfície. O ácido da cárie entra seguindo a direção deles, por isso a lesão tem forma de cone. Ex.: na fissura os prismas se abrem em leque e a lesão fica larga no fundo; na superfície lisa eles são retos e a lesão aponta para a dentina.",
      fonte: "Katchburian & Arana, Histologia e Embriologia Oral; imagem: Felicitas B. Bidlack et al, CC BY 4.0 (Wikimedia Commons, SEM vs HIM imaging of mouse enamel.jpg)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/8/8c/SEM_vs_HIM_imaging_of_mouse_enamel.jpg"], legs: ["Esmalte visto em microscopia eletrônica: os prismas aparecem como bastões arrumados lado a lado (esmalte de camundongo)."], alts: ["Microscopia eletrônica mostrando os prismas do esmalte"] },
    "Fusobacterium": { d: "Bacilo Gram-negativo anaeróbio, comprido e de pontas finas (fusiforme). O Fusobacterium nucleatum é o organismo-ponte clássico: liga os colonizadores iniciais aos tardios no biofilme. Ex.: aparece em grande quantidade no biofilme de quem fica dias sem escovar e na gengivite.",
      fonte: "Marsh & Martin, Microbiologia Oral; imagem: Dr.V.R.Dowell, Public domain (Wikimedia Commons, Fusobacterium novum 01.jpg)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Fusobacterium_novum_01.jpg/960px-Fusobacterium_novum_01.jpg"], legs: ["Bacilos de Fusobacterium em coloração de Gram: compridos e de pontas finas (fusiformes)."], alts: ["Bacilos fusiformes corados de rosa no microscópio"] },
    "clorexidina": { d: "Antisséptico mais usado em bochecho na Odontologia (0,12%). Gruda na boca e age por horas, mas penetra pouco no biofilme maduro e mancha os dentes de marrom com o uso longo. Complementa, não substitui, a escova e o fio. Ex.: indicada por poucos dias depois de uma cirurgia, quando o paciente não consegue escovar a região.",
      fonte: "Newman et al., Carranza Periodontia Clínica; imagem: Whispyhistory, CC0 (Wikimedia Commons, Chlorhexidine 2%.jpg)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Chlorhexidine_2%25.jpg/960px-Chlorhexidine_2%25.jpg"], legs: ["Frasco de solução de clorexidina."], alts: ["Frasco de clorexidina"] },
    "nistatina": { d: "Antifúngico que se liga ao ergosterol da membrana do fungo e abre poros nela. Quase não é absorvido pelo intestino, por isso age na boca por contato (suspensão para bochecho). Ex.: tratamento da candidíase pseudomembranosa em idoso com prótese, com a prótese fora da boca.",
      fonte: "Andrade, Terapêutica Medicamentosa em Odontologia; Neville et al., Patologia Oral e Maxilofacial; imagem: MarinaVladivostok, CC0 (Wikimedia Commons, Nystatin ball-and-stick.png)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Nystatin_ball-and-stick.png/960px-Nystatin_ball-and-stick.png"], legs: ["Modelo da molécula de nistatina, o antifúngico que se liga ao ergosterol."], alts: ["Modelo de bolas e varetas da molécula de nistatina"] },
    "cemento": { d: "Tecido mineralizado fino que cobre a raiz do dente e prende as fibras do ligamento periodontal. Tem menos mineral que o esmalte, então dissolve em pH mais alto: a raiz exposta pega cárie mais fácil. Ex.: idoso com recessão gengival tem cárie no cemento da raiz.",
      fonte: "Katchburian & Arana, Histologia e Embriologia Oral; imagem: User:Time3000 and User:Ian Furst, CC BY-SA 3.0 (Wikimedia Commons, Basic anatomy tooth.jpg)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Basic_anatomy_tooth.jpg/960px-Basic_anatomy_tooth.jpg"], legs: ["Anatomia do dente: o cemento é a camada fina que cobre a raiz, por fora da dentina."], alts: ["Desenho do dente em corte com suas camadas"] },
    "síndrome de Sjögren": { d: "Doença autoimune em que linfócitos atacam as glândulas salivares e lacrimais: boca e olhos secos. Pela xerostomia, o paciente tem muita cárie (cervical e de raiz) e candidíase. Ex.: mulher de 50 anos com boca seca, olhos ardendo e cáries novas em vários dentes.",
      fonte: "Neville et al., Patologia Oral e Maxilofacial, 4ª ed.; imagem: Goran tek-en, following request by and knowledge from Tom (LT), CC BY-SA 4.0 (Wikimedia Commons, Salivary glands labeled.svg)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Salivary_glands_labeled.svg/960px-Salivary_glands_labeled.svg.png"], legs: ["Glândulas salivares maiores (parótida, submandibular e sublingual), que são atacadas na síndrome de Sjögren."], alts: ["Desenho das glândulas salivares no rosto"] },
    "Treponema": { d: "Gênero de espiroquetas (espirais flexíveis). O Treponema denticola vive no biofilme subgengival e está ligado à periodontite; o Treponema pallidum causa a sífilis. Ex.: no microscópio de campo escuro, o material da bolsa periodontal mostra espiroquetas se movendo como saca-rolhas.",
      fonte: "Marsh & Martin, Microbiologia Oral; Tortora, Funke & Case, Microbiologia; imagem: CDC, Public domain (Wikimedia Commons, Treponema pallidum 01.png)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/9/91/Treponema_pallidum_01.png"], legs: ["Treponema pallidum, uma espiroqueta (espiral flexível), visto ao microscópio."], alts: ["Bactérias em espiral no microscópio"] },
    "verniz fluoretado": { d: "Flúor em alta concentração (cerca de 22.600 ppm) numa resina que gruda no dente e solta flúor por horas, formando fluoreto de cálcio. Aplicação profissional, segura até em criança pequena porque usa pouca quantidade. Ex.: aplicado a cada 3 a 6 meses em crianças com risco alto de cárie.",
      fonte: "Ministério da Saúde, Guia de recomendações para o uso de fluoretos no Brasil (2009); imagem: Awvh, CC BY-SA 4.0 (Wikimedia Commons, Fluoride varnish.jpg)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Fluoride_varnish.jpg/960px-Fluoride_varnish.jpg"], legs: ["Verniz fluoretado: resina com flúor em alta concentração aplicada nos dentes pelo profissional."], alts: ["Embalagem e aplicação de verniz fluoretado"] },
    "recessão gengival": { d: "Quando a margem da gengiva desce e deixa a raiz exposta. Vem de escovação traumática, periodontite ou idade. A raiz exposta pode ficar sensível e ter cárie de raiz. Ex.: idoso com raízes à mostra nos pré-molares inferiores.",
      fonte: "Newman et al., Carranza Periodontia Clínica; imagem: Lesion, CC BY-SA 3.0 (Wikimedia Commons, Periodontal terms diagram gingival recession.png)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/6/65/Periodontal_terms_diagram_gingival_recession.png"], legs: ["Esquema da recessão gengival: a margem da gengiva desce e a raiz fica exposta."], alts: ["Esquema de dente com gengiva retraída"] },
    "Clostridium": { d: "Gênero de bacilos Gram-positivos anaeróbios que formam esporos, muito resistentes a calor e desinfetantes (ex.: C. tetani, do tétano). Por causa deles a esterilização precisa matar esporos. Ex.: o teste biológico da autoclave usa esporos para provar que o ciclo matou tudo.",
      fonte: "Tortora, Funke & Case, Microbiologia; imagem: Content Providers: CDC, Public domain (Wikimedia Commons, Clostridium botulinum 01.png)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/5/58/Clostridium_botulinum_01.png"], legs: ["Clostridium ao microscópio: bacilos Gram-positivos que formam esporos resistentes."], alts: ["Bacilos de Clostridium corados no microscópio"] },
    "citocina": { d: "Proteína 'mensageira' que as células de defesa soltam para avisar e comandar outras células (ex.: IL-1, TNF). Dilatam vasos, chamam leucócitos, dão febre e, em excesso, destroem tecido. Ex.: na periodontite, citocinas ativam os osteoclastos que reabsorvem o osso alveolar.",
      fonte: "Abbas, Lichtman & Pillai, Imunologia Celular e Molecular; imagem: Ramin Herati, Public domain (Wikimedia Commons, IL10 Crystal Structure.rsh.png)",
      img: ["https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/IL10_Crystal_Structure.rsh.png/960px-IL10_Crystal_Structure.rsh.png"], legs: ["Estrutura de uma citocina (interleucina-10), proteína mensageira das células de defesa."], alts: ["Modelo colorido da proteína interleucina-10"] }
  };
  Object.keys(NOVOS).forEach(function (k) {
    var tem = Object.keys(B.glossario).some(function (x) { return x.toLowerCase() === k.toLowerCase(); });
    if (!tem) B.glossario[k] = NOVOS[k];
  });
})();
