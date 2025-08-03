// Aguarda o carregamento completo da página para iniciar os scripts.
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa os ícones da biblioteca Lucide.
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Vincula as funções de clique aos botões.
    initializeActionButtons();

    // Aplica as animações de entrada nos elementos.
    initializeEntryAnimations();
    
    // Adiciona o efeito de ondulação (ripple) aos botões.
    setupClickAnimations();
    
    // Configura listeners para acessibilidade (navegação por teclado).
    setupAccessibilityHandlers();
});

// Associa cada botão (pelo ID) à sua função correspondente.
function initializeActionButtons() {
    const actions = {
        'whatsapp-btn': openWhatsApp,
        'website-btn': openWebsite,
        'location-btn': openLocation,
    };

    for (const id in actions) {
        const button = document.getElementById(id);
        if (button) {
            button.addEventListener('click', actions[id]);
        }
    }
}

// Controla as animações de entrada dos elementos da página.
function initializeEntryAnimations() {
    // Anima o cabeçalho
    const header = document.querySelector('.header');
    if (header) {
        header.style.opacity = '0';
        header.style.animation = `slide-up 0.8s ease-out forwards`;
    }

    // Anima o contêiner de botões com um pequeno atraso
    const buttonsContainer = document.querySelector('.buttons-container');
    if (buttonsContainer) {
        buttonsContainer.style.opacity = '0';
        buttonsContainer.style.animation = `fade-in 0.6s ease-out 0.4s forwards`;
    }
    
    // Anima cada botão individualmente, com um atraso progressivo.
    const buttonWrappers = document.querySelectorAll('.button-wrapper');
    buttonWrappers.forEach((wrapper, index) => {
        wrapper.style.opacity = '0';
        wrapper.style.animation = `slide-up 0.8s ease-out ${0.6 + index * 0.2}s forwards`;
    });
}

// Abre o link do WhatsApp em uma nova aba.
function openWhatsApp() {
    const phoneNumber = '558999223263';
    const message = encodeURIComponent("Olá! Gostaria de mais informações.");
    const url = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showFeedback('O WhatsApp será aberto em uma nova aba! 📱');
}

// Abre o site em uma nova aba.
function openWebsite() {
    const url = 'https://clubeamigosdacomunidade.com.br';
    window.open(url, '_blank', 'noopener,noreferrer');
    showFeedback('Nosso site será aberto em uma nova aba! 🌐');
}

// Abre a localização no mapa em uma nova aba.
function openLocation() {
    const query = encodeURIComponent("Clube Amigos da Comunidade Picos PI");
    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${query}`;
    window.open(mapsUrl, '_blank', 'noopener,noreferrer');
    showFeedback('Redirecionando para o mapa! 🗺️');
}

// Adiciona o efeito de ondulação (ripple) ao clique dos botões.
function setupClickAnimations() {
    document.querySelectorAll('.link-bio-button').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = button.getBoundingClientRect();
            
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.3)';
            ripple.style.pointerEvents = 'none';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            ripple.style.width = ripple.style.height = `${Math.max(rect.width, rect.height)}px`;
            ripple.style.left = `${e.clientX - rect.left - button.offsetWidth / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - button.offsetHeight / 2}px`;

            this.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Mostra uma notificação temporária (toast) na tela.
function showFeedback(message) {
    const existingFeedback = document.querySelector('.feedback-toast');
    if (existingFeedback) existingFeedback.remove();
    
    const feedback = document.createElement('div');
    feedback.className = 'feedback-toast';
    feedback.textContent = message;
    
    document.body.appendChild(feedback);
    
    // Adiciona a classe 'show' para animar a entrada e a remove para animar a saída.
    setTimeout(() => feedback.classList.add('show'), 10);
    setTimeout(() => {
        feedback.classList.remove('show');
        setTimeout(() => feedback.remove(), 300); // Remove o elemento após a animação de saída.
    }, 3000);
}

// Cria e injeta os estilos do toast dinamicamente.
function addFeedbackStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .feedback-toast {
            position: fixed;
            top: 2rem; left: 50%;
            transform: translate(-50%, -100px);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 0.75rem 1.5rem;
            border-radius: 2rem;
            font-size: 0.875rem;
            font-weight: 500;
            z-index: 1000;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
        }
        .feedback-toast.show {
            transform: translate(-50%, 0);
        }
    `;
    document.head.appendChild(style);
}
addFeedbackStyles();

// Detecta o uso do teclado para navegação para melhorar a acessibilidade do foco.
function setupAccessibilityHandlers() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
}