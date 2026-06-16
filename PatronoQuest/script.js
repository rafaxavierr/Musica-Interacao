/* ======================================================
   JORNADA DO PATRONO - Script Principal
   Experiência imersiva inspirada no teste do Patrono
   Personagem: Edwiges (coruja do Harry Potter)
   ====================================================== */

// ==================== VARIÁVEIS GLOBAIS ====================

// Personagem selecionado (será substituído pela plataforma)
const personagemSelecionado = "Harry Potter";

// Pontuação do jogador
let pontos = 0;

// Pergunta atual (índice 0-5)
let perguntaAtual = 0;

// Estado do jogo
let jogoIniciado = false;

// Posições dos pontos mágicos na trilha (correspondentes ao SVG)
const posicoesParadas = [
    { x: 50, y: 500 },
    { x: 300, y: 380 },
    { x: 550, y: 280 },
    { x: 800, y: 320 },
    { x: 1050, y: 180 },
    { x: 1150, y: 100 }
];

// ==================== SELECIONAR ELEMENTOS ====================

const telaInicial = document.getElementById('tela-inicial');
const telaJogo = document.getElementById('tela-jogo');
const telaFinal = document.getElementById('tela-final');
const btnIniciar = document.getElementById('btn-iniciar');
const btnReiniciar = document.getElementById('btn-reiniciar');
const personagemEl = document.getElementById('personagem');
const janelaPergunta = document.getElementById('janela-pergunta');
const perguntaNumero = document.getElementById('pergunta-numero');
const perguntaTexto = document.getElementById('pergunta-texto');
const alternativasEl = document.getElementById('alternativas');
const feedbackEl = document.getElementById('feedback');
const feedbackTexto = document.getElementById('feedback-texto');
const hudAcertos = document.getElementById('hud-acertos');
const hudPergunta = document.getElementById('hud-pergunta');
const trilhaLuz = document.getElementById('trilha-luz');
const trilhaBrilho = document.getElementById('trilha-brilho');
const tituloFinal = document.getElementById('titulo-final');
const mensagemFinal = document.getElementById('mensagem-final');
const pontuacaoValor = document.getElementById('pontuacao-valor');
const patronoContainer = document.getElementById('patrono-container');
const conteudoFinal = document.getElementById('conteudo-final');
const particulasJogo = document.getElementById('particulas-jogo');
const particulasFinal = document.getElementById('particulas-final');
const vagalumesContainer = document.getElementById('vagalumes');

// ==================== ARRAY DE PERGUNTAS ====================

const perguntas = [
    {
        enunciado: "Qual é o feitiço utilizado para invocar um Patrono?",
        alternativas: [
            "Lumos Maxima",
            "Expecto Patronum",
            "Expelliarmus",
            "Protego Totalum"
        ],
        correta: 1
    },
    {
        enunciado: "Qual é a forma do Patrono de Harry Potter?",
        alternativas: [
            "Um lobo",
            "Uma fênix",
            "Um cervo",
            "Uma lontra"
        ],
        correta: 2
    },
    {
        enunciado: "Qual objeto é necessário para destruir uma Horcrux?",
        alternativas: [
            "Varinha das Varinhas",
            "Presa de basilisco",
            "Espada de Gryffindor",
            "Presa de basilisco ou Espada de Gryffindor"
        ],
        correta: 3
    },
    {
        enunciado: "Quem é o verdadeiro dono da Varinha das Varinhas ao final da saga?",
        alternativas: [
            "Voldemort",
            "Dumbledore",
            "Draco Malfoy",
            "Harry Potter"
        ],
        correta: 3
    },
    {
        enunciado: "Qual é o nome do elfo doméstico que ajuda Harry Potter?",
        alternativas: [
            "Kreacher",
            "Winky",
            "Dobby",
            "Hokey"
        ],
        correta: 2
    },
    {
        enunciado: "Qual é a lembrança que Snape pede para Harry ver no Pensieve antes de morrer?",
        alternativas: [
            "Sua infância com Lily",
            "Suas lágrimas (memórias)",
            "O plano de Dumbledore",
            "A profecia completa"
        ],
        correta: 1
    }
];

// ==================== FUNÇÃO INICIAR JOGO ====================

// Inicia a jornada do jogador
function iniciarJogo() {
    jogoIniciado = true;
    pontos = 0;
    perguntaAtual = 0;

    // Atualizar HUD
    atualizarPontuacao();

    // Transição de telas
    telaInicial.classList.remove('ativa');
    
    setTimeout(function() {
        telaJogo.classList.add('ativa');
        
        // Resetar trilha
        trilhaLuz.style.strokeDashoffset = '2000';
        trilhaBrilho.style.strokeDashoffset = '2000';
        
        // Resetar pontos mágicos
        var pontosMagicos = document.querySelectorAll('.ponto-magico');
        pontosMagicos.forEach(function(ponto) {
            ponto.classList.remove('ativo', 'completo', 'erro');
        });

        // Posicionar Edwiges no início
        posicionarPersonagem(0);
        
        // Tornar Edwiges visível com animação de caminhada
        setTimeout(function() {
            personagemEl.classList.add('visivel');
            
            // Iluminar primeiro trecho da trilha
            iluminarTrilha(0);
            
            // Ativar primeiro ponto
            pontosMagicos[0].classList.add('ativo');
            
            // Iniciar primeira parada após animação
            setTimeout(function() {
                personagemEl.classList.remove('andando');
                mostrarPergunta();
            }, 1500);
        }, 800);
    }, 1200);
}

// ==================== FUNÇÃO MOVER PERSONAGEM ====================

// Move a Edwiges pela trilha mágica com animação de caminhada
function moverPersonagem(indicePonto) {
    // Adicionar animação de caminhada
    personagemEl.classList.add('andando');
    
    var pos = calcularPosicaoTela(posicoesParadas[indicePonto]);
    personagemEl.style.left = pos.x + 'px';
    personagemEl.style.top = pos.y + 'px';
    
    // Parar animação de caminhada quando chegar
    setTimeout(function() {
        personagemEl.classList.remove('andando');
    }, 2000);
}

// Posiciona a Edwiges sem animação de transição
function posicionarPersonagem(indicePonto) {
    var pos = calcularPosicaoTela(posicoesParadas[indicePonto]);
    personagemEl.style.transition = 'none';
    personagemEl.style.left = pos.x + 'px';
    personagemEl.style.top = pos.y + 'px';
    
    // Restaurar transição depois de posicionar
    setTimeout(function() {
        personagemEl.style.transition = 'left 2s ease-in-out, top 2s ease-in-out, opacity 1s ease';
    }, 50);
}

// Calcula a posição na tela a partir das coordenadas do SVG
function calcularPosicaoTela(posicaoSVG) {
    var svg = document.getElementById('trilha-svg');
    var rect = svg.getBoundingClientRect();
    var viewBox = svg.viewBox.baseVal;
    
    var escalaX = rect.width / viewBox.width;
    var escalaY = rect.height / viewBox.height;
    
    return {
        x: rect.left + (posicaoSVG.x * escalaX) - (personagemEl.offsetWidth / 2),
        y: rect.top + (posicaoSVG.y * escalaY) - personagemEl.offsetHeight + 10
    };
}

// ==================== FUNÇÃO ILUMINAR TRILHA ====================

// Ilumina progressivamente a trilha de luz
function iluminarTrilha(indicePonto) {
    var totalPontos = posicoesParadas.length;
    var percentual = ((indicePonto + 1) / totalPontos);
    var offset = 2000 - (2000 * percentual);
    
    // Animar a trilha luminosa
    trilhaLuz.style.transition = 'stroke-dashoffset 2s ease';
    trilhaLuz.style.strokeDashoffset = offset;
    
    // Animar o brilho dourado da trilha
    trilhaBrilho.style.transition = 'stroke-dashoffset 2.5s ease';
    trilhaBrilho.style.strokeDashoffset = offset;
}

// ==================== FUNÇÃO MOSTRAR PERGUNTA ====================

// Exibe a pergunta atual na janela mágica
function mostrarPergunta() {
    if (perguntaAtual >= perguntas.length) {
        finalizarJogo();
        return;
    }

    var pergunta = perguntas[perguntaAtual];
    
    // Atualizar conteúdo da pergunta
    perguntaNumero.textContent = 'Pergunta ' + (perguntaAtual + 1) + ' de 6';
    perguntaTexto.textContent = pergunta.enunciado;
    
    // Criar alternativas
    alternativasEl.innerHTML = '';
    pergunta.alternativas.forEach(function(texto, indice) {
        var botao = document.createElement('button');
        botao.className = 'alternativa';
        botao.textContent = texto;
        botao.addEventListener('click', function() {
            verificarResposta(indice);
        });
        alternativasEl.appendChild(botao);
    });
    
    // Mostrar janela
    janelaPergunta.classList.remove('oculto');
}

// ==================== FUNÇÃO VERIFICAR RESPOSTA ====================

// Verifica se a resposta está correta
function verificarResposta(indiceEscolhido) {
    var pergunta = perguntas[perguntaAtual];
    var acertou = (indiceEscolhido === pergunta.correta);
    var alternativas = alternativasEl.querySelectorAll('.alternativa');
    
    // Desabilitar todas as alternativas
    alternativas.forEach(function(alt) {
        alt.classList.add('desabilitada');
    });
    
    // Marcar a correta
    alternativas[pergunta.correta].classList.add('correta');
    
    // Marcar pontos mágicos no SVG
    var pontosMagicos = document.querySelectorAll('.ponto-magico');
    
    if (acertou) {
        pontos++;
        pontosMagicos[perguntaAtual].classList.remove('ativo');
        pontosMagicos[perguntaAtual].classList.add('completo');
        mostrarFeedback(true);
        criarParticulas('dourada', 30);
    } else {
        alternativas[indiceEscolhido].classList.add('incorreta');
        pontosMagicos[perguntaAtual].classList.remove('ativo');
        pontosMagicos[perguntaAtual].classList.add('erro');
        mostrarFeedback(false);
        criarParticulas('vermelha', 15);
    }
    
    // Atualizar pontuação
    atualizarPontuacao();
    
    // Avançar após um tempo
    setTimeout(function() {
        proximaParada();
    }, 2200);
}

// ==================== FUNÇÃO ATUALIZAR PONTUAÇÃO ====================

// Atualiza a pontuação exibida no HUD
function atualizarPontuacao() {
    hudAcertos.textContent = pontos;
    hudPergunta.textContent = Math.min(perguntaAtual + 1, 6);
}

// ==================== FUNÇÃO MOSTRAR FEEDBACK ====================

// Exibe a mensagem de acerto ou erro
function mostrarFeedback(acertou) {
    feedbackEl.classList.remove('oculto', 'acerto', 'erro');
    
    if (acertou) {
        feedbackTexto.textContent = '✦ Resposta correta! ✦';
        feedbackEl.classList.add('acerto');
    } else {
        feedbackTexto.textContent = 'Resposta incorreta.';
        feedbackEl.classList.add('erro');
    }
    
    // Esconder feedback após um tempo
    setTimeout(function() {
        feedbackEl.classList.add('oculto');
    }, 1800);
}

// ==================== FUNÇÃO PRÓXIMA PARADA ====================

// Avança para a próxima parada na trilha
function proximaParada() {
    // Esconder janela de pergunta
    janelaPergunta.classList.add('oculto');
    
    // Incrementar pergunta
    perguntaAtual++;
    
    // Verificar se o jogo acabou
    if (perguntaAtual >= perguntas.length) {
        setTimeout(function() {
            finalizarJogo();
        }, 1500);
        return;
    }
    
    // Mover Edwiges para próximo ponto (com animação de caminhada)
    moverPersonagem(perguntaAtual);
    
    // Iluminar próximo trecho da trilha
    iluminarTrilha(perguntaAtual);
    
    // Ativar próximo ponto mágico
    var pontosMagicos = document.querySelectorAll('.ponto-magico');
    pontosMagicos[perguntaAtual].classList.add('ativo');
    
    // Mostrar próxima pergunta após Edwiges chegar
    setTimeout(function() {
        mostrarPergunta();
    }, 2500);
}

// ==================== FUNÇÃO FINALIZAR JOGO ====================

// Finaliza o jogo e mostra o resultado
function finalizarJogo() {
    jogoIniciado = false;
    
    // Esconder elementos do jogo
    janelaPergunta.classList.add('oculto');
    feedbackEl.classList.add('oculto');
    personagemEl.classList.remove('visivel', 'andando');
    
    // Transição de telas
    telaJogo.classList.remove('ativa');
    
    setTimeout(function() {
        // Determinar vitória ou derrota
        var venceu = pontos >= 4;
        
        // Configurar tela final
        telaFinal.classList.remove('vitoria', 'derrota');
        
        if (venceu) {
            telaFinal.classList.add('vitoria');
            tituloFinal.textContent = 'VOCÊ ENCONTROU A LUZ';
            mensagemFinal.textContent = 'A floresta reconheceu seu domínio sobre os mistérios do mundo mágico. Seu Patrono surge brilhante, iluminando todo o caminho.';
            patronoContainer.classList.remove('oculto');
            btnReiniciar.textContent = 'JOGAR NOVAMENTE';
            criarParticulasFinais('dourada', 50);
        } else {
            telaFinal.classList.add('derrota');
            tituloFinal.textContent = 'A MAGIA AINDA NÃO DESPERTOU';
            mensagemFinal.textContent = 'A floresta ainda guarda seus segredos. Continue estudando os mistérios do mundo mágico e tente novamente quando estiver preparado.';
            patronoContainer.classList.add('oculto');
            btnReiniciar.textContent = 'TENTAR NOVAMENTE';
            criarParticulasFinais('azul', 20);
        }
        
        pontuacaoValor.textContent = pontos + ' / 6';
        
        telaFinal.classList.add('ativa');
    }, 1200);
}

// ==================== FUNÇÃO REINICIAR JOGO ====================

// Reinicia o jogo do início
function reiniciarJogo() {
    // Limpar partículas
    particulasFinal.innerHTML = '';
    particulasJogo.innerHTML = '';
    
    // Resetar estado
    pontos = 0;
    perguntaAtual = 0;
    
    // Esconder tela final
    telaFinal.classList.remove('ativa', 'vitoria', 'derrota');
    
    // Resetar patrono
    patronoContainer.classList.add('oculto');
    
    // Voltar para tela inicial
    setTimeout(function() {
        telaInicial.classList.add('ativa');
    }, 500);
}

// ==================== FUNÇÃO CRIAR PARTÍCULAS ====================

// Cria efeito de partículas mágicas
function criarParticulas(tipo, quantidade) {
    var container = particulasJogo;
    
    for (var i = 0; i < quantidade; i++) {
        var particula = document.createElement('div');
        particula.className = 'particula';
        
        // Posição aleatória no centro da tela
        var x = (window.innerWidth / 2) + (Math.random() - 0.5) * 200;
        var y = (window.innerHeight / 2) + (Math.random() - 0.5) * 100;
        
        particula.style.left = x + 'px';
        particula.style.top = y + 'px';
        
        // Tamanho aleatório
        var tamanho = 3 + Math.random() * 6;
        particula.style.width = tamanho + 'px';
        particula.style.height = tamanho + 'px';
        
        // Cor baseada no tipo
        if (tipo === 'dourada') {
            var matiz = 40 + Math.random() * 20;
            particula.style.background = 'radial-gradient(circle, hsla(' + matiz + ', 80%, 65%, 0.9), hsla(' + matiz + ', 70%, 45%, 0.5), transparent)';
            particula.style.boxShadow = '0 0 ' + (tamanho * 2) + 'px hsla(' + matiz + ', 80%, 55%, 0.5)';
        } else {
            var matiz = 0 + Math.random() * 15;
            particula.style.background = 'radial-gradient(circle, hsla(' + matiz + ', 60%, 55%, 0.7), hsla(' + matiz + ', 50%, 35%, 0.3), transparent)';
            particula.style.boxShadow = '0 0 ' + (tamanho * 2) + 'px hsla(' + matiz + ', 60%, 45%, 0.3)';
        }
        
        // Animação customizada
        var duracao = 1 + Math.random() * 1.5;
        var dx = (Math.random() - 0.5) * 150;
        particula.style.setProperty('--duracao', duracao + 's');
        particula.style.setProperty('--dx', dx + 'px');
        particula.style.animationDelay = (Math.random() * 0.5) + 's';
        
        container.appendChild(particula);
        
        // Remover após animação
        (function(p, d) {
            setTimeout(function() {
                if (p.parentNode) p.parentNode.removeChild(p);
            }, (d + 1) * 1000);
        })(particula, duracao);
    }
}

// Cria partículas para a tela final
function criarParticulasFinais(tipo, quantidade) {
    var container = particulasFinal;
    
    for (var i = 0; i < quantidade; i++) {
        (function(index) {
            setTimeout(function() {
                var particula = document.createElement('div');
                particula.className = 'particula';
                
                var x = Math.random() * window.innerWidth;
                var y = window.innerHeight * 0.3 + Math.random() * (window.innerHeight * 0.5);
                
                particula.style.left = x + 'px';
                particula.style.top = y + 'px';
                
                var tamanho = 2 + Math.random() * 5;
                particula.style.width = tamanho + 'px';
                particula.style.height = tamanho + 'px';
                
                if (tipo === 'dourada') {
                    var matiz = 35 + Math.random() * 25;
                    particula.style.background = 'radial-gradient(circle, hsla(' + matiz + ', 80%, 65%, 0.8), transparent)';
                    particula.style.boxShadow = '0 0 ' + (tamanho * 3) + 'px hsla(' + matiz + ', 80%, 55%, 0.4)';
                } else {
                    var matiz = 210 + Math.random() * 30;
                    particula.style.background = 'radial-gradient(circle, hsla(' + matiz + ', 60%, 55%, 0.6), transparent)';
                    particula.style.boxShadow = '0 0 ' + (tamanho * 2) + 'px hsla(' + matiz + ', 50%, 45%, 0.3)';
                }
                
                var duracao = 2 + Math.random() * 3;
                var dx = (Math.random() - 0.5) * 80;
                particula.style.setProperty('--duracao', duracao + 's');
                particula.style.setProperty('--dx', dx + 'px');
                
                container.appendChild(particula);
                
                setTimeout(function() {
                    if (particula.parentNode) particula.parentNode.removeChild(particula);
                }, duracao * 1000);
            }, index * 100);
        })(i);
    }
}

// ==================== VAGALUMES ====================

// Cria vagalumes flutuantes no cenário (tom amarelo/dourado)
function criarVagalumes() {
    var totalVagalumes = 18;
    
    for (var i = 0; i < totalVagalumes; i++) {
        var vagalume = document.createElement('div');
        vagalume.className = 'vagalume';
        
        // Posição aleatória
        vagalume.style.left = Math.random() * 100 + '%';
        vagalume.style.top = (20 + Math.random() * 70) + '%';
        
        // Direção aleatória do movimento
        var dx = (Math.random() - 0.5) * 100;
        var dy = (Math.random() - 0.5) * 60;
        vagalume.style.setProperty('--dx', dx + 'px');
        vagalume.style.setProperty('--dy', dy + 'px');
        
        // Duração e delay aleatórios
        var duracao = 5 + Math.random() * 8;
        vagalume.style.setProperty('--duracao', duracao + 's');
        vagalume.style.animationDelay = Math.random() * duracao + 's';
        
        // Tamanho variável
        var tamanho = 3 + Math.random() * 4;
        vagalume.style.width = tamanho + 'px';
        vagalume.style.height = tamanho + 'px';
        
        vagalumesContainer.appendChild(vagalume);
    }
}

// ==================== PARTÍCULAS DA TELA INICIAL ====================

// Cria partículas decorativas flutuando na tela inicial
function criarParticulasInicio() {
    var container = document.getElementById('particulas-inicio');
    var total = 20;
    
    for (var i = 0; i < total; i++) {
        var particula = document.createElement('div');
        particula.className = 'particula';
        
        particula.style.left = Math.random() * 100 + '%';
        particula.style.top = Math.random() * 100 + '%';
        
        var tamanho = 2 + Math.random() * 3;
        particula.style.width = tamanho + 'px';
        particula.style.height = tamanho + 'px';
        
        // Partículas com tom dourado/amarelo
        var matiz = 35 + Math.random() * 30;
        particula.style.background = 'radial-gradient(circle, hsla(' + matiz + ', 70%, 65%, 0.6), transparent)';
        particula.style.boxShadow = '0 0 ' + (tamanho * 2) + 'px hsla(' + matiz + ', 70%, 55%, 0.3)';
        
        var duracao = 4 + Math.random() * 6;
        var dx = (Math.random() - 0.5) * 50;
        particula.style.setProperty('--duracao', duracao + 's');
        particula.style.setProperty('--dx', dx + 'px');
        particula.style.animationDelay = Math.random() * duracao + 's';
        particula.style.animationIterationCount = 'infinite';
        
        container.appendChild(particula);
    }
}

// ==================== REDIMENSIONAMENTO ====================

// Reposiciona Edwiges quando a janela muda de tamanho
function handleResize() {
    if (jogoIniciado && personagemEl.classList.contains('visivel')) {
        posicionarPersonagem(perguntaAtual);
    }
}

// ==================== EVENTOS ====================

// Evento do botão iniciar
btnIniciar.addEventListener('click', iniciarJogo);

// Evento do botão reiniciar
btnReiniciar.addEventListener('click', reiniciarJogo);

// Evento de redimensionamento da janela
window.addEventListener('resize', handleResize);

// Inicializar efeitos visuais ao carregar
window.addEventListener('DOMContentLoaded', function() {
    criarVagalumes();
    criarParticulasInicio();
});

// Caso DOMContentLoaded já tenha disparado
if (document.readyState !== 'loading') {
    criarVagalumes();
    criarParticulasInicio();
}
