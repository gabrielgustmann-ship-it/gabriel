// Seleção dos elementos de acessibilidade
const btnModoEscuro = document.getElementById('btnModoEscuro');
const btnAumentarFonte = document.getElementById('btnAumentarFonte');
const btnDiminuirFonte = document.getElementById('btnDiminuirFonte');
const btnLeituraVoz = document.getElementById('btnLeituraVoz');

const body = document.body;
const textoConteudo = document.getElementById('textoConteudo');

// --- 1. MODO FURTIVO S.H.I.E.L.D. (ALTO CONTRASTE) ---
btnModoEscuro.addEventListener('click', () => {
    body.classList.toggle('modo-escuro');
   
    if (body.classList.contains('modo-escuro')) {
        btnModoEscuro.textContent = 'Modo Padrão 🔵';
    } else {
        btnModoEscuro.textContent = 'Modo Furtivo S.H.I.E.L.D. 🕶️';
    }
});

// --- 2. GERENCIADOR DE TAMANHO DE FONTE ---
let tamanhoFonteAtual = 17;

btnAumentarFonte.addEventListener('click', () => {
    if (tamanhoFonteAtual < 26) {
        tamanhoFonteAtual += 2;  
        atualizarTamanhoFonte();
    }
});

btnDiminuirFonte.addEventListener('click', () => {
    if (tamanhoFonteAtual > 13) {
        tamanhoFonteAtual -= 2;  
        atualizarTamanhoFonte();
    }
});

function atualizarTamanhoFonte() {
    textoConteudo.style.fontSize = `${tamanhoFonteAtual}px`;
   
    const elementosInternos = textoConteudo.querySelectorAll('p, h2, h3, h4, strong, span');
    elementosInternos.forEach(elemento => {
        if (elemento.tagName === 'H2') {
            elemento.style.fontSize = `${tamanhoFonteAtual + 6}px`;
        } else if (elemento.tagName === 'H3' || elemento.tagName === 'H4') {
            elemento.style.fontSize = `${tamanhoFonteAtual + 3}px`;
        } else {
            elemento.style.fontSize = `${tamanhoFonteAtual}px`;
        }
    });
}

// --- 3. SÍNTESE DE VOZ (LEITURA DO ARTIGO) ---
let executandoLeitura = false;
let sinteseVoz;

btnLeituraVoz.addEventListener('click', () => {
    if (executandoLeitura) {
        window.speechSynthesis.cancel();
        btnLeituraVoz.textContent = 'Ouvir Relatório 🔊';
        executandoLeitura = false;
        return;
    }

    const textoParaLer = textoConteudo.innerText;

    if (textoParaLer.trim() !== "") {
        sinteseVoz = new SpeechSynthesisUtterance(textoParaLer);
        sinteseVoz.lang = 'pt-BR';
        sinteseVoz.rate = 1.0;

        sinteseVoz.onend = () => {
            btnLeituraVoz.textContent = 'Ouvir Relatório 🔊';
            executandoLeitura = false;
        };

        window.speechSynthesis.speak(sinteseVoz);
        btnLeituraVoz.textContent = 'Parar Leitura ⏹️';
        executandoLeitura = true;
    }
});

// --- 4. BOTÕES INTERATIVOS DO CABEÇALHO E ALERTA ---
const botoesNav = document.querySelectorAll('.btn-nav[data-secao]');
botoesNav.forEach(botao => {
    botao.addEventListener('click', () => {
        // Atualiza visual do botão ativo
        botoesNav.forEach(b => b.classList.remove('ativo'));
        botao.classList.add('ativo');

        // Rola suavemente até a seção escolhida
        const alvo = document.getElementById(`secao-${botao.dataset.secao}`);
        if (alvo) {
            alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

const btnAlerta = document.getElementById('btnAlerta');
const bannerAlerta = document.getElementById('bannerAlerta');
const btnFecharAlerta = document.getElementById('btnFecharAlerta');

btnAlerta.addEventListener('click', () => {
    bannerAlerta.classList.toggle('oculto');
});

btnFecharAlerta.addEventListener('click', () => {
    bannerAlerta.classList.add('oculto');
});

// --- 5. DOSSIÊ INTERATIVO DOS VINGADORES ---
const dadosHerois = {
    ironman: {
        nome: "Tony Stark — Homem de Ferro",
        classe: "Classe: Gênio / Armadura Motorizada",
        descricao: "Filantropo, engenheiro brilhante e criador da armadura Mark. Utiliza um Reator Arc miniaturizado no peito para alimentar sistemas de voo, repulsores de energia e inteligência tática avançada.",
        poder: "90%"
    },
    capitao: {
        nome: "Steve Rogers — Capitão América",
        classe: "Classe: Supersoldado / Estrategista",
        descricao: "Aprimorado ao auge da perfeição humana pelo Soro do Supersoldado. Líder nato dos Vingadores, empunha um escudo indestrutível feito de Vibranium.",
        poder: "85%"
    },
    thor: {
        nome: "Thor Odinson — Deus do Trovão",
        classe: "Classe: Asgardiano / Elemental",
        descricao: "Príncipe de Asgard e portador do martelo encantado Mjölnir e do machado Rompe-Tormentas. Controla raios, tempestades e possui força física divina.",
        poder: "98%"
    },
    hulk: {
        nome: "Bruce Banner — O Incrível Hulk",
        classe: "Classe: Radiação Gama / Força Bruta",
        descricao: "Cientista renomado que, após exposição à radiação gama, transforma-se em um gigante esmeralda cuja força física cresce proporcionalmente à sua fúria.",
        poder: "99%"
    },
    viuva: {
        nome: "Natasha Romanoff — Viúva Negra",
        classe: "Classe: Espionagem / Combate Tático",
        descricao: "Mestre em artes marciais, infiltração e inteligência estratégica. Equipada com braceletes de descarga elétrica (Mordida da Viúva) e precisão absoluta.",
        poder: "80%"
    }
};

const botoesHerois = document.querySelectorAll('.btn-heroi');
const heroiNome = document.getElementById('heroiNome');
const heroiClasse = document.getElementById('heroiClasse');
const heroiDescricao = document.getElementById('heroiDescricao');
const heroiPoder = document.getElementById('heroiPoder');

botoesHerois.forEach(btn => {
    btn.addEventListener('click', () => {
        botoesHerois.forEach(b => b.classList.remove('ativo'));
        btn.classList.add('ativo');

        const info = dadosHerois[btn.dataset.heroi];
        if (info) {
            heroiNome.textContent = info.nome;
            heroiClasse.textContent = info.classe;
            heroiDescricao.textContent = info.descricao;
            heroiPoder.style.width = info.poder;
            heroiPoder.textContent = info.poder;
        }
    });
});