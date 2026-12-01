/* Simulador de dose de anestésico (Rafael 26/11/2026: "tem que ter algo interativo pra gente simular e ver se acertou").
   Aparece dentro do balão "dose máxima": primeiro ensina de onde sai cada número, embaixo o mini simulado.
   Doses máximas: tabela de Andrade (livro da disciplina). Epinefrina: 0,2 mg no saudável e 0,04 mg no cardiopata. */
(function () {
  var B = window.BANCOS && window.BANCOS.farmaco; if (!B || !B.glossario) return;

  var ANEST = [
    { id: 'lido', nome: 'Lidocaína 2% com epinefrina 1:100.000', mgkg: 4.4, teto: 300, mgTub: 36, epiTub: 0.018 },
    { id: 'mepi2', nome: 'Mepivacaína 2% com epinefrina 1:100.000', mgkg: 4.4, teto: 300, mgTub: 36, epiTub: 0.018 },
    { id: 'mepi3', nome: 'Mepivacaína 3% sem vasoconstritor', mgkg: 4.4, teto: 300, mgTub: 54, epiTub: 0 },
    { id: 'arti1', nome: 'Articaína 4% com epinefrina 1:100.000', mgkg: 7, teto: 500, mgTub: 72, epiTub: 0.018 },
    { id: 'arti2', nome: 'Articaína 4% com epinefrina 1:200.000', mgkg: 7, teto: 500, mgTub: 72, epiTub: 0.009 },
    { id: 'bupi', nome: 'Bupivacaína 0,5% com epinefrina 1:200.000', mgkg: 1.3, teto: 90, mgTub: 9, epiTub: 0.009 }
  ];
  var PESOS = [18, 25, 32, 45, 50, 55, 60, 65, 70, 72, 80, 90, 100];
  var fmt = function (n) { return String(Math.round(n * 1000) / 1000).replace('.', ','); };

  var ENSINA = ''
    + '<div class="cd-ensina">'
    + '<p><b>De onde vem cada número</b></p>'
    + '<p>1. <b>A dose máxima por quilo</b> (ex.: 4,4 na lidocaína) é quanto de anestésico o corpo aguenta por cada kg, em mg. Vem da tabela do livro (Andrade). Cada anestésico tem o seu.</p>'
    + '<p>2. <b>Os mg de um tubete</b> saem da porcentagem: 2% = 20 mg em cada mL. O tubete tem 1,8 mL, então 20 × 1,8 = 36 mg.</p>'
    + '<p>3. <b>Conta do anestésico</b>: peso × dose por kg = total que ele aguenta (sem passar do teto) ÷ mg do tubete. Arredonda sempre para baixo.</p>'
    + '<p>4. <b>Conta da epinefrina</b>: 1:100.000 = 0,018 mg por tubete; 1:200.000 = 0,009 mg. O saudável aguenta até 0,2 mg, o cardiopata só 0,04 mg. Teto ÷ mg do tubete.</p>'
    + '<p>5. <b>Resposta</b>: das duas contas, vale a que dá MENOS tubetes. Assim nenhum dos dois passa do limite.</p>'
    + '<p>⛽ É como um tanque: cabe 264 mg, cada galão (tubete) tem 36 mg, cabem 7 galões.</p>'
    + '</div>';

  var SIM = ''
    + '<div class="cdose" data-cdose="1">'
    + '<p class="cd-tit"><b>🧪 Simulador: calcule você</b></p>'
    + '<button type="button" class="cd-sortear">Sortear paciente</button>'
    + '<div class="cd-caso"></div>'
    + '</div>';

  var alvo = B.glossario['dose máxima'];
  if (alvo) alvo.html = (alvo.html || '') + ENSINA + SIM;

  function sorteia(box) {
    var peso = PESOS[Math.floor(Math.random() * PESOS.length)];
    var cardio = Math.random() < 0.45;
    box.dataset.peso = peso; box.dataset.cardio = cardio ? '1' : '';
    var caso = box.querySelector('.cd-caso');
    caso.innerHTML = '<p class="cd-pac">Paciente de <b>' + peso + ' kg</b>, ' + (cardio ? '<b>cardiopata</b>' : '<b>saudável</b>') + '</p>'
      + '<p>1. Escolha o anestésico</p>'
      + ANEST.map(function (a) { return '<label class="cd-op"><input type="radio" name="cd-an" value="' + a.id + '"> ' + a.nome + '</label>'; }).join('')
      + '<p>2. Quantos tubetes, no máximo?</p>'
      + '<input type="number" class="cd-num" min="0" step="1" inputmode="numeric" placeholder="nº de tubetes">'
      + '<button type="button" class="cd-conferir">Conferir</button>'
      + '<div class="cd-res"></div>';
  }

  function confere(box) {
    var res = box.querySelector('.cd-res');
    var marcado = box.querySelector('input[name="cd-an"]:checked');
    var num = parseInt(box.querySelector('.cd-num').value, 10);
    if (!marcado) { res.innerHTML = '<p>Escolha um anestésico primeiro 👆</p>'; return; }
    if (isNaN(num)) { res.innerHTML = '<p>Escreva quantos tubetes 👆</p>'; return; }
    var a = ANEST.filter(function (x) { return x.id === marcado.value; })[0];
    var peso = +box.dataset.peso, cardio = !!box.dataset.cardio;
    var bruto = peso * a.mgkg, total = Math.min(bruto, a.teto);
    var tubA = Math.floor(total / a.mgTub + 1e-9);
    var tetoEpi = cardio ? 0.04 : 0.2;
    var tubE = a.epiTub ? Math.floor(tetoEpi / a.epiTub + 1e-9) : Infinity;
    var certo = Math.min(tubA, tubE);
    var quem = tubE < tubA ? 'a epinefrina' : 'o anestésico';
    var p = [];
    p.push('<p><b>Conta do anestésico</b><br>' + peso + ' kg × ' + fmt(a.mgkg) + ' = ' + fmt(bruto) + ' mg'
      + (bruto > a.teto ? ' → passa do teto, fica ' + a.teto + ' mg' : '') + '<br>' + fmt(total) + ' ÷ ' + a.mgTub + ' mg por tubete = ' + fmt(total / a.mgTub) + ' → <b>' + tubA + ' tubetes</b></p>');
    if (a.epiTub) p.push('<p><b>Conta da epinefrina</b> (' + (cardio ? 'cardiopata, teto 0,04 mg' : 'saudável, teto 0,2 mg') + ')<br>' + fmt(tetoEpi) + ' ÷ ' + fmt(a.epiTub) + ' mg por tubete = ' + fmt(tetoEpi / a.epiTub) + ' → <b>' + tubE + ' tubetes</b></p>');
    else p.push('<p><b>Sem vasoconstritor</b>: não tem conta de epinefrina, vale só a do anestésico (e ele dura menos)</p>');
    var veredito;
    if (num === certo) veredito = '<p class="cd-ok">✅ Acertou! No máximo ' + certo + ' tubetes' + (a.epiTub ? ', quem limita é ' + quem : '') + '</p>';
    else if (num > certo) {
      var estoura = (a.epiTub && num > tubE) ? 'a epinefrina' : 'o anestésico';
      veredito = '<p class="cd-erro">❌ Passou do limite: com ' + num + ' tubetes estoura ' + estoura + (cardio && estoura === 'a epinefrina' ? ' (cardiopata aguenta só 0,04 mg)' : '') + '. O máximo é ' + certo + '</p>';
    } else veredito = '<p class="cd-meio">⚠️ Seguro, mas dava pra usar até ' + certo + ' tubetes</p>';
    if (cardio && a.epiTub === 0.018) p.push('<p>💡 No cardiopata, a epinefrina 1:200.000 rende o dobro de tubetes que a 1:100.000</p>');
    res.innerHTML = veredito + p.join('') + '<button type="button" class="cd-sortear">Outro paciente</button>';
  }

  document.addEventListener('click', function (e) {
    var t = e.target; if (!t || !t.closest) return;
    var box = t.closest('.cdose'); if (!box) return;
    if (t.classList.contains('cd-sortear')) { e.preventDefault(); e.stopPropagation(); sorteia(box); }
    else if (t.classList.contains('cd-conferir')) { e.preventDefault(); e.stopPropagation(); confere(box); }
  }, true);

  var css = document.createElement('style');
  css.textContent = '.cd-ensina p{margin:.4em 0;line-height:1.45}'
    + '.cdose{margin-top:1em;padding:.8em;border:2px dashed var(--cor,#3b6);border-radius:12px}'
    + '.cdose button{margin:.5em 0;padding:.55em 1em;border:0;border-radius:999px;background:var(--cor,#3b6);color:#fff;font-weight:700;font-size:1em;cursor:pointer}'
    + '.cd-op{display:block;margin:.3em 0;font-size:.95em}'
    + '.cd-num{width:9em;padding:.45em;font-size:1em;border:1px solid #aaa;border-radius:8px}'
    + '.cd-ok{color:#1a7f37;font-weight:700}.cd-erro{color:#c0392b;font-weight:700}.cd-meio{color:#b7791f;font-weight:700}'
    + '.cd-res p{margin:.45em 0;line-height:1.45}';
  document.head.appendChild(css);
})();
