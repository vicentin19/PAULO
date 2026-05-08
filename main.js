const objetivos = [
  { label: "Me Formar", date: new Date("2026-12-18T00:00:00") },
  { label: "Abrir Minha Empresa", date: new Date("2027-01-01T00:00:00") },
  { label: "Comprar Minha Casa", date: new Date("2027-12-30T00:00:00") },
  { label: "Comprar Meu Carro", date: new Date("2027-12-30T00:00:00") }
];

let index = 0;
const tempoExibicao = 20000; // 20 Segundos na tela
let tempoRestanteProgresso = tempoExibicao;

function update() {
  const agora = new Date();
  const alvo = objetivos[index].date;
  const diff = alvo - agora;

  document.getElementById('title').innerText = objetivos[index].label;

  // Cálculo do tempo
  let d = 0, h = 0, m = 0, s = 0;
  if (diff > 0) {
      d = Math.floor(diff / (1000 * 60 * 60 * 24));
      h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      m = Math.floor((diff / 1000 / 60) % 60);
      s = Math.floor((diff / 1000) % 60);
  }

  // Aplica no HTML
  document.getElementById('d').innerText = d.toString().padStart(2, '0');
  document.getElementById('h').innerText = h.toString().padStart(2, '0');
  document.getElementById('m').innerText = m.toString().padStart(2, '0');
  document.getElementById('s').innerText = s.toString().padStart(2, '0');

  // Barra de progresso (calculada a cada 100ms para ser suave)
  tempoRestanteProgresso -= 100;
  const porcentagem = (tempoRestanteProgresso / tempoExibicao) * 100;
  document.getElementById('progress').style.width = (100 - porcentagem) + "%";

  if (tempoRestanteProgresso <= 0) {
      proximoObjetivo();
  }
}

function proximoObjetivo() {
  index = (index + 1) % objetivos.length;
  tempoRestanteProgresso = tempoExibicao;
  
  const card = document.getElementById('content');
  card.classList.remove('fade');
  void card.offsetWidth; // Reinicia a animação
  card.classList.add('fade');
}

// Inicia o ciclo
setInterval(update, 100);
update();
