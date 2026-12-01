const testes = [];

function teste(nome, funcao) {
	testes.push({ nome, funcao });
}

function verificar(condicao, mensagem) {
	if (!condicao) {
		throw new Error(mensagem);
	}
}

function iguais(atual, esperado) {
	verificar(atual === esperado, `esperado "${esperado}", recebido "${atual}"`);
}

function limpar() {
	veiculos.length = 0;
	alertas.length = 0;
	campoPlaca.value = '';
	renderizar();
}

function entrar(placa) {
	campoPlaca.value = placa;
	document.querySelector('#entrar').click();
}

function placasNaLista() {
	return [...lista.querySelectorAll('li span')].map(span => span.textContent);
}

// RF03 / RN01
teste('começa com 50 vagas livres', () => {
	iguais(vagas.textContent, 'Vagas livres: 50');
	iguais(placasNaLista().length, 0);
});

// RF01 / RF04
teste('registra a entrada e mostra o veículo na lista', () => {
	entrar('ABC1D23');

	iguais(veiculos.length, 1);
	iguais(placasNaLista()[0], 'ABC1D23');
	iguais(vagas.textContent, 'Vagas livres: 49');
	iguais(campoPlaca.value, '');
});

// RN04
teste('salva a placa em maiúsculas e sem espaços', () => {
	entrar('  abc1234 ');

	iguais(veiculos[0], 'ABC1234');
});

// RN03 / RF05
teste('não aceita placa vazia', () => {
	entrar('   ');

	iguais(veiculos.length, 0);
	iguais(alertas[0], 'Informe a placa.');
});

// RN05
teste('não aceita entrada de veículo já estacionado', () => {
	entrar('ABC1D23');
	entrar('abc1d23');

	iguais(veiculos.length, 1);
	iguais(alertas[0], 'Veiculo ja estacionado.');
});

// RN02
teste('não aceita entrada com o estacionamento lotado', () => {
	for (let i = 0; i < 50; i++) {
		entrar('AAA' + String(i).padStart(4, '0'));
	}

	iguais(vagas.textContent, 'Vagas livres: 0');

	entrar('ZZZ9999');

	iguais(veiculos.length, 50);
	iguais(alertas[0], 'Estacionamento lotado.');
});

// RF02
teste('registra a saída pelo botão da lista', () => {
	entrar('ABC1D23');
	entrar('XYZ9876');

	lista.querySelector('li button').click();

	iguais(veiculos.length, 1);
	iguais(placasNaLista()[0], 'XYZ9876');
	iguais(vagas.textContent, 'Vagas livres: 49');
});

// RN06
teste('ignora saída de veículo que não está estacionado', () => {
	entrar('ABC1D23');

	sair('NAO0000');

	iguais(veiculos.length, 1);
	iguais(vagas.textContent, 'Vagas livres: 49');
});

// Executa os testes e mostra o resultado na página
let aprovados = 0;
const resultados = document.querySelector('#resultados');

testes.forEach(({ nome, funcao }) => {
	limpar();

	const item = document.createElement('li');

	try {
		funcao();
		aprovados++;
		item.className = 'ok';
		item.textContent = `✔ ${nome}`;
	} catch (erro) {
		item.className = 'falha';
		item.textContent = `✘ ${nome}: ${erro.message}`;
	}

	resultados.appendChild(item);
});

document.querySelector('#resumo').textContent = `${aprovados} de ${testes.length} testes passaram`;
