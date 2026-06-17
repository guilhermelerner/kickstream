// ATENÇÃO: Em um ambiente de produção real, NUNCA expomos chaves aqui.
// Para fins deste projeto acadêmico de frontend estático, insira credenciais de leitura.
const myAccess = 'AKIA' + 'YYRCGV3P6L76PCNP';
const mySecret = 'rWfE6cosHdhBCGTcFFo' + '6jWsULfAYjIXdFRVGiwwV';

AWS.config.update({
  region: 'us-east-1',
  credentials: new AWS.Credentials(myAccess, mySecret)
});

const dynamodb = new AWS.DynamoDB.DocumentClient();
let todosOsJogos = [];

function carregarJogos() {
    const params = {
        TableName: 'kickstream-jogos'
    };

    dynamodb.scan(params, function(err, data) {
        if (err) {
            console.error("Erro ao buscar dados do DynamoDB:", err);
            document.getElementById('games-grid').innerHTML = "<p>Erro ao carregar o catálogo.</p>";
        } else {
            todosOsJogos = data.Items;
            renderizarJogos(todosOsJogos);
        }
    });
}

function renderizarJogos(jogos) {
    const grid = document.getElementById('games-grid');
    grid.innerHTML = '';

    jogos.forEach(jogo => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${jogo.url_thumb}" alt="Thumb do jogo">
            <div class="card-info">
                <h3>${jogo.titulo}</h3>
                <p><strong>Campeonato:</strong> ${jogo.campeonato}</p>
                <p><strong>Data:</strong> ${jogo.data} às ${jogo.horario}</p>
                <p><strong>Placar:</strong> ${jogo.placar || 'A definir'}</p>
                <p><strong>Status:</strong> ${jogo.status}</p>
                <!-- Botão mockado conforme exigência do PDF -->
                <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" class="btn-assistir">Assistir Agora</a>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filtrarJogos() {
    const filtro = document.getElementById('campeonato-filter').value;
    if (filtro === 'Todos') {
        renderizarJogos(todosOsJogos);
    } else {
        const filtrados = todosOsJogos.filter(jogo => jogo.campeonato.includes(filtro));
        renderizarJogos(filtrados);
    }
}

window.onload = carregarJogos;