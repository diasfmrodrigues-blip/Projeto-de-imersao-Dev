const cardContainer = document.querySelector('.class-container');
const inputBusca = document.querySelector('#input-busca');
let dados = [];

async function iniciarBuscar() {
    // Carrega os dados do JSON apenas na primeira vez que a função é chamada
    if (dados.length === 0) {
        try {
            const resposta = await fetch('data.json');
            if (!resposta.ok) {
                throw new Error('Erro ao carregar o arquivo de dados.');
            }
            dados = await resposta.json();
        } catch (error) {
            console.error(error);
            cardContainer.innerHTML = '<p>Ocorreu um erro ao buscar os dados. Tente novamente.</p>';
            return;
        }
    }

    const termoBusca = inputBusca.value.toLowerCase();
    const resultados = dados.filter(dado =>
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(resultados);
}

function renderizarCards(items) {
    cardContainer.innerHTML = ''; // Limpa o container antes de adicionar novos cards

    if (items.length === 0) {
        cardContainer.innerHTML = '<p>Nenhum resultado encontrado.</p>';
        return;
    }

    items.forEach((dado, index) => {
        const article = document.createElement('article');
        article.classList.add('card');
        // Adiciona um atraso escalonado para a animação de entrada
        article.style.animationDelay = `${index * 100}ms`;
        article.innerHTML = `
        <div class="card-title-container">
            <i class="${dado.logo} card-logo"></i>
            <h2>${dado.nome}</h2>
        </div>
        <p>${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    });
}
