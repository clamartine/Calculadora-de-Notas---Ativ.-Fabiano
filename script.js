// ===============================
// FUNÇÕES PRINCIPAIS
// ===============================

// Função que calcula a média das notas
function calcularMedia(nota1, nota2) {
  const media = (nota1 + nota2) / 2;
  return media;
}

// Função que usa estrutura condicional para definir a situação
function verificarSituacao(media) {
  if (media >= 7) {
    return "Aprovado";
  } else {
    return "Reprovado";
  }
}

// ===============================
// ELEMENTOS DA PÁGINA
// ===============================
const form = document.getElementById("formNotas");
const campoNome = document.getElementById("nomeAluno");
const campoNota1 = document.getElementById("nota1");
const campoNota2 = document.getElementById("nota2");
const mensagemErro = document.getElementById("mensagemErro");
const resultado = document.getElementById("resultado");
const barra = document.getElementById("barraPreenchida");

// ===============================
// MENSAGENS DE ERRO
// ===============================

// Mostra a mensagem de erro e destaca o campo com problema
function mostrarErro(mensagem, campo) {
  mensagemErro.textContent = "⚠ " + mensagem;
  mensagemErro.hidden = false;
  campo.classList.add("invalido");
  campo.focus();
  resultado.classList.add("oculto");
}

// Esconde a mensagem de erro e tira o destaque dos campos
function limparErro() {
  mensagemErro.textContent = "";
  mensagemErro.hidden = true;
  campoNome.classList.remove("invalido");
  campoNota1.classList.remove("invalido");
  campoNota2.classList.remove("invalido");
}

// Verifica uma nota e devolve o erro encontrado ("" se estiver tudo certo)
function validarNota(campo, nomeDaNota) {
  if (campo.validity.badInput) {
    return "A " + nomeDaNota + " precisa ser um número.";
  }

  if (campo.value === "") {
    return "Preencha a " + nomeDaNota + ".";
  }

  const nota = parseFloat(campo.value);

  if (nota < 0 || nota > 10) {
    return "A " + nomeDaNota + " é inválida: digite um valor entre 0 e 10.";
  }

  return "";
}

// Confere todos os campos antes de calcular
function camposValidos() {
  limparErro();
  campoNome.value = campoNome.value.trim();

  if (campoNome.value === "") {
    mostrarErro("Digite o nome do aluno.", campoNome);
    return false;
  }

  let erro = validarNota(campoNota1, "Nota 1");
  if (erro !== "") {
    mostrarErro(erro, campoNota1);
    return false;
  }

  erro = validarNota(campoNota2, "Nota 2");
  if (erro !== "") {
    mostrarErro(erro, campoNota2);
    return false;
  }

  return true;
}

// ===============================
// EXIBIÇÃO COM getElementById
// ===============================

// Exibe "Nome do aluno:" e "Média obtida:"
function exibirNomeEMedia(nome, media, cor) {
  resultado.classList.remove("oculto", "neutro", "aprovado", "reprovado");
  resultado.classList.add(cor);

  document.getElementById("nomeResultado").textContent = nome;
  document.getElementById("valorMedia").textContent = media.toFixed(2);

  // Reinicia a barra para ela animar a cada clique
  barra.style.width = "0";
  void barra.offsetWidth;
  barra.style.width = media * 10 + "%";
}

// Exibe "Situação:"
function exibirSituacao(situacao) {
  if (situacao === "Aprovado") {
    document.getElementById("situacaoResultado").textContent = "✔ Aprovado";
  } else {
    document.getElementById("situacaoResultado").textContent = "✖ Reprovado";
  }

  document.getElementById("linhaSituacao").hidden = false;
}

// ===============================
// BOTÕES
// ===============================

// Botão MÉDIA: exibe nome e média
document.getElementById("btnMedia").addEventListener("click", function () {
  if (!camposValidos()) {
    return;
  }

  const nota1 = parseFloat(campoNota1.value);
  const nota2 = parseFloat(campoNota2.value);
  const media = calcularMedia(nota1, nota2);

  exibirNomeEMedia(campoNome.value, media, "neutro");
  document.getElementById("linhaSituacao").hidden = true;
});

// Botão SITUAÇÃO: exibe nome, média e situação
document.getElementById("btnSituacao").addEventListener("click", function () {
  if (!camposValidos()) {
    return;
  }

  const nota1 = parseFloat(campoNota1.value);
  const nota2 = parseFloat(campoNota2.value);
  const media = calcularMedia(nota1, nota2);
  const situacao = verificarSituacao(media);

  if (situacao === "Aprovado") {
    exibirNomeEMedia(campoNome.value, media, "aprovado");
  } else {
    exibirNomeEMedia(campoNome.value, media, "reprovado");
  }

  exibirSituacao(situacao);
});

// Botão LIMPAR: apaga os campos, o erro e o resultado
document.getElementById("btnLimpar").addEventListener("click", function () {
  form.reset();
  limparErro();

  resultado.classList.add("oculto");
  resultado.classList.remove("neutro", "aprovado", "reprovado");

  document.getElementById("nomeResultado").textContent = "";
  document.getElementById("valorMedia").textContent = "";
  document.getElementById("situacaoResultado").textContent = "";
  document.getElementById("linhaSituacao").hidden = true;
  barra.style.width = "0";

  campoNome.focus();
});

// Quando o usuário volta a digitar, o erro some
form.addEventListener("input", limparErro);

// Evita que a página recarregue ao apertar Enter
form.addEventListener("submit", function (event) {
  event.preventDefault();
});