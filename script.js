/**
 * Lógica do Simulador de Estufa de Soja - Agrinho 2026
 * Focado no equilíbrio entre Produção e Meio Ambiente
 */

// 1. Seleção dos elementos da interface
const sliderTemp = document.getElementById('temp');
const sliderAr = document.getElementById('ar');
const sliderSolo = document.getElementById('solo');

const displayTemp = document.getElementById('val-temp');
const displayAr = document.getElementById('val-ar');
const displaySolo = document.getElementById('val-solo');

const planta = document.getElementById('planta');
const statusBadge = document.getElementById('status');
const tituloFeedback = document.getElementById('feedback-titulo');
const textoFeedback = document.getElementById('feedback-texto');
const containerVisual = document.getElementById('bg-visual');

// 2. Definição das faixas ideais (Parâmetros Agronômicos)
const IDEAL = {
    tempMin: 20,
    tempMax: 30,
    arMin: 60,
    arMax: 80,
    soloMin: 50,
    soloMax: 70
};

// 3. Função principal de atualização
function atualizarSimulador() {
    // Obtendo valores atuais dos sliders
    const t = parseInt(sliderTemp.value);
    const a = parseInt(sliderAr.value);
    const s = parseInt(sliderSolo.value);

    // Atualizando os números na tela
    displayTemp.textContent = t;
    displayAr.textContent = a;
    displaySolo.textContent = s;

    // Cálculo do desequilíbrio (quantos fatores estão fora do ideal)
    let pontosDeErro = 0;
    let mensagensErro = [];

    if (t < IDEAL.tempMin || t > IDEAL.tempMax) {
        pontosDeErro++;
        mensagensErro.push(t < IDEAL.tempMin ? "Temperatura muito baixa" : "Calor excessivo");
    }
    if (a < IDEAL.arMin || a > IDEAL.arMax) {
        pontosDeErro++;
        mensagensErro.push("Humidade do ar desequilibrada");
    }
    if (s < IDEAL.soloMin || s > IDEAL.soloMax) {
        pontosDeErro++;
        mensagensErro.push(s < IDEAL.soloMin ? "Solo muito seco" : "Solo encharcado");
    }

    // 4. Atualização da Interface Baseada no Estado
    if (pontosDeErro === 0) {
        // ESTADO: EQUILÍBRIO TOTAL (AGRO FORTE)
        aplicarEstado(
            "🌿", 
            "1.3", 
            "otimo", 
            "Equilíbrio Perfeito!", 
            "A produção está forte e o meio ambiente preservado. Futuro sustentável garantido!",
            "#e3f2fd" // Azul céu claro
        );
    } else if (pontosDeErro === 1) {
        // ESTADO: ATENÇÃO
        aplicarEstado(
            "🍃", 
            "1.0", 
            "atencao", 
            "Alerta de Desvio", 
            `Atenção: ${mensagensErro[0]}. O equilíbrio está a ser perdido.`,
            "#fff9c4" // Amarelo suave
        );
    } else {
        // ESTADO: CRÍTICO (FUTURO EM RISCO)/**
 * Lógica do Simulador de Estufa de Soja - Agrinho 2026
 * Focado no equilíbrio entre Produção e Meio Ambiente
 */

// 1. Seleção dos elementos da interface
const sliderTemp = document.getElementById('temp');
const sliderAr = document.getElementById('ar');
const sliderSolo = document.getElementById('solo');

const displayTemp = document.getElementById('val-temp');
const displayAr = document.getElementById('val-ar');
const displaySolo = document.getElementById('val-solo');

const planta = document.getElementById('planta');
const statusBadge = document.getElementById('status');
const tituloFeedback = document.getElementById('feedback-titulo');
const textoFeedback = document.getElementById('feedback-texto');
const containerVisual = document.getElementById('bg-visual');

// 2. Definição das faixas ideais (Parâmetros Agronômicos)
const IDEAL = {
    tempMin: 20,
    tempMax: 30,
    arMin: 60,
    arMax: 80,
    soloMin: 50,
    soloMax: 70
};

// 3. Função principal de atualização
function atualizarSimulador() {
    // Obtendo valores atuais dos sliders
    const t = parseInt(sliderTemp.value);
    const a = parseInt(sliderAr.value);
    const s = parseInt(sliderSolo.value);

    // Atualizando os números na tela
    displayTemp.textContent = t;
    displayAr.textContent = a;
    displaySolo.textContent = s;

    // Cálculo do desequilíbrio (quantos fatores estão fora do ideal)
    let pontosDeErro = 0;
    let mensagensErro = [];

    if (t < IDEAL.tempMin || t > IDEAL.tempMax) {
        pontosDeErro++;
        mensagensErro.push(t < IDEAL.tempMin ? "Temperatura muito baixa" : "Calor excessivo");
    }
    if (a < IDEAL.arMin || a > IDEAL.arMax) {
        pontosDeErro++;
        mensagensErro.push("Humidade do ar desequilibrada");
    }
    if (s < IDEAL.soloMin || s > IDEAL.soloMax) {
        pontosDeErro++;
        mensagensErro.push(s < IDEAL.soloMin ? "Solo muito seco" : "Solo encharcado");
    }

    // 4. Atualização da Interface Baseada no Estado
    if (pontosDeErro === 0) {
        // ESTADO: EQUILÍBRIO TOTAL (AGRO FORTE)
        aplicarEstado(
            "🌿", 
            "1.3", 
            "otimo", 
            "Equilíbrio Perfeito!", 
            "A produção está forte e o meio ambiente preservado. Futuro sustentável garantido!",
            "#e3f2fd" // Azul céu claro
        );
    } else if (pontosDeErro === 1) {
        // ESTADO: ATENÇÃO
        aplicarEstado(
            "🍃", 
            "1.0", 
            "atencao", 
            "Alerta de Desvio", 
            `Atenção: ${mensagensErro[0]}. O equilíbrio está a ser perdido.`,
            "#fff9c4" // Amarelo suave
        );
    } else {
        // ESTADO: CRÍTICO (FUTURO EM RISCO)
        aplicarEstado(
            "🍂", 
            "0.8", 
            "perigo", 
            "Sistema em Colapso", 
            "Muitos recursos desperdiçados e planta em sofrimento. O agro precisa de equilíbrio!",
            "#ffcdd2" // Vermelho suave
        );
    }
}

/**
 * Função auxiliar para mudar o visual da página
 */
function aplicarEstado(emoji, escala, classeStatus, titulo, texto, corFundo) {
    planta.textContent = emoji;
    planta.style.transform = `scale(${escala})`;
    statusBadge.className = `status-badge ${classeStatus}`;
    statusBadge.textContent = classeStatus === "otimo" ? "Condição Ideal" : 
                             classeStatus === "atencao" ? "Ajuste Necessário" : "Risco Ambiental";
    
    tituloFeedback.textContent = titulo;
    textoFeedback.textContent = texto;
    containerVisual.style.backgroundColor = corFundo;
}

// 5. Adicionando os "Escutadores" (Listeners)
// Eles detectam quando o usuário mexe em qualquer slider
sliderTemp.addEventListener('input', atualizarSimulador);
sliderAr.addEventListener('input', atualizarSimulador);
sliderSolo.addEventListener('input', atualizarSimulador);

// Inicializa o simulador ao carregar a página
atualizarSimulador();
        aplicarEstado(
            "🍂", 
            "0.8", 
            "perigo", 
            "Sistema em Colapso", 
            "Muitos recursos desperdiçados e planta em sofrimento. O agro precisa de equilíbrio!",
            "#ffcdd2" // Vermelho suave
        );
    }
}

// 5. Adicionando os "Escutadores" (Listeners)
// Eles detectam quando o usuário mexe em qualquer slider
sliderTemp.addEventListener('input', atualizarSimulador);
sliderAr.addEventListener('input', atualizarSimulador);
sliderSolo.addEventListener('input', atualizarSimulador);

// Inicializa o simulador ao carregar a página
atualizarSimulador();
        aplicarEstado(
}

/**
 * Função auxiliar para mudar o visual da página
 */
function aplicarEstado(emoji, escala, classeStatus, titulo, texto, corFundo) {
    planta.textContent = emoji;
    planta.style.transform = `scale(${escala})`;
    statusBadge.className = `status-badge ${classeStatus}`;
    statusBadge.textContent = classeStatus === "otimo" ? "Condição Ideal" : 
                             classeStatus === "atencao" ? "Ajuste Necessário" : "Risco Ambiental";
    
    tituloFeedback.textContent = titulo;
    textoFeedback.textContent = texto;
    containerVisual.style.backgroundColor = corFundo;
}

// 5. Adicionando os "Escutadores" (Listeners)
// Eles detectam quando o usuário mexe em qualquer slider
sliderTemp.addEventListener('input', atualizarSimulador);
sliderAr.addEventListener('input', atualizarSimulador);
sliderSolo.addEventListener('input', atualizarSimulador);

// Inicializa o simulador ao carregar a página
atualizarSimulador();