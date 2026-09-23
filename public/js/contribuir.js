/* ============================================================
   contribuir.js — monta o e-mail de envio de materiais.
   O endereço é montado aqui (e não escrito no HTML) para
   dificultar a coleta automática por robôs.
   ============================================================ */

(function () {
  'use strict';

  var destino = ['pedrohgpasin', 'gmail.com'].join('@');
  var $ = function (id) { return document.getElementById(id); };

  $('ctEndereco').textContent = destino;

  function valor(id) { return $(id).value.trim(); }

  function montar() {
    var tipos = Array.prototype.map.call(
      document.querySelectorAll('input[name="tipo"]:checked'), function (c) { return c.value; });
    var uso = document.querySelector('input[name="uso"]:checked');
    var nome = valor('ctNome');
    var assunto = '[Acervo Henrique Elfes] ' + (tipos.length ? tipos.join(', ') : 'Material') + (nome ? ' — ' + nome : '');
    var linhas = [
      'Olá! Tenho um material do professor Henrique Elfes para o acervo.',
      '',
      'Nome: ' + (nome || ''),
      'Relação com o professor: ' + valor('ctRelacao'),
      'Tipo de material: ' + tipos.join(', '),
      'Quando e onde: ' + valor('ctQuando'),
      'Como obtive: ' + valor('ctOrigem'),
      '',
      'O que é:',
      valor('ctDescricao'),
      '',
      'Uso autorizado: ' + (uso ? uso.value : ''),
      '',
      '(Arquivos anexados a este e-mail ou links abaixo.)',
      ''
    ];
    return { assunto: assunto, corpo: linhas.join('\n') };
  }

  function avisar(txt) {
    $('ctStatus').textContent = txt;
  }

  function copiar(texto, msg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(texto).then(function () { avisar(msg); }, function () { avisar('Não consegui copiar; selecione o texto manualmente.'); });
    } else {
      var t = document.createElement('textarea');
      t.value = texto; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); avisar(msg); } catch (e) { avisar('Não consegui copiar; selecione o texto manualmente.'); }
      document.body.removeChild(t);
    }
  }

  $('ctForm').addEventListener('submit', function (ev) {
    ev.preventDefault();
    var m = montar();
    window.location.href = 'mailto:' + destino + '?subject=' + encodeURIComponent(m.assunto) + '&body=' + encodeURIComponent(m.corpo);
    avisar('Abrindo o seu programa de e-mail… Não esqueça de anexar os arquivos. Se nada abriu, use o endereço abaixo.');
  });

  $('ctCopiarTexto').addEventListener('click', function () {
    var m = montar();
    copiar('Assunto: ' + m.assunto + '\n\n' + m.corpo, 'Texto copiado. Cole num e-mail novo para ' + destino + '.');
  });

  $('ctCopiarEndereco').addEventListener('click', function () {
    copiar(destino, 'Endereço copiado.');
  });
})();
