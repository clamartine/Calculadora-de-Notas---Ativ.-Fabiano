// Função que pega a data e a hora atuais e exibe na página
function mostrarDataHora() {
  const agora = new Date();

  // Hora no formato brasileiro: 16:25:08
  const hora = agora.toLocaleTimeString("pt-BR");

  // Data por extenso: sexta-feira, 27 de novembro de 2026
  let data = agora.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Deixa a primeira letra maiúscula (Sexta-feira...)
  data = data.charAt(0).toUpperCase() + data.slice(1);

  document.getElementById("hora").textContent = hora;
  document.getElementById("data").textContent = data;
}

// Mostra assim que a página abre...
mostrarDataHora();

// ...e atualiza a cada 1 segundo (1000 milissegundos)
setInterval(mostrarDataHora, 1000);