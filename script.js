const capacidade = 50;
const veiculos = [];

const campoPlaca = document.querySelector('#placa');
const lista = document.querySelector('#lista');
const vagas = document.querySelector('#vagas');

function renderizar() {
	vagas.textContent = `Vagas livres: ${capacidade - veiculos.length}`;
	lista.innerHTML = '';

	veiculos.forEach(placa => {
		const item = document.createElement('li');

		const texto = document.createElement('span');
		texto.textContent = placa;

		const botao = document.createElement('button');
		botao.textContent = 'Saida';
		botao.addEventListener('click', () => sair(placa));

		item.append(texto, botao);
		lista.appendChild(item);
	});
}

function registrarEntrada() {
	const placa = campoPlaca.value.trim().toUpperCase();

	if (!placa) {
		return alert('Informe a placa.');
	}

	if (veiculos.includes(placa)) {
		return alert('Veiculo ja estacionado.');
	}

	if (veiculos.length >= capacidade) {
		return alert('Estacionamento lotado.');
	}

	veiculos.push(placa);
	campoPlaca.value = '';
	renderizar();
}

function sair(placa) {
	const indice = veiculos.indexOf(placa);

	if (indice >= 0) {
		veiculos.splice(indice, 1);
		renderizar();
	}
}

document.querySelector('#entrar').addEventListener('click', registrarEntrada);

renderizar();
