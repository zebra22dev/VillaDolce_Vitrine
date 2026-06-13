// Controle de telas (SPA)
const screens = { 
    home: 'screen-home', 
    menu: 'screen-menu', 
    encomendas: 'screen-encomendas' 
};

let currentScreen = 'home';

// Troca de tela com animação
function showScreen(name) {
    const prev = document.getElementById(screens[currentScreen]);
    const next = document.getElementById(screens[name]);
    
    // Evita bugar se clicar na tela que já tá aberta
    if (prev === next) return;

    // Esconde a anterior
    prev.classList.remove('active');
    
    // Dá um tempinho pro CSS agir antes de mostrar a nova
    setTimeout(() => {
        next.classList.add('active');
        next.scrollTop = 0; // Volta pro topo
    }, 60);
    
    currentScreen = name;
}


// Navegação das abas do menu
document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tab-btn');
    const cats = document.querySelectorAll('.menu-category');

    tabs.forEach(btn => {
        btn.addEventListener('click', () => {
            // Limpa os ativos
            tabs.forEach(t => t.classList.remove('active'));
            cats.forEach(c => c.classList.remove('visible'));
            
            // Marca a aba atual
            btn.classList.add('active');
            
            // Mostra a categoria certa puxando do data-cat
            const targetId = 'cat-' + btn.dataset.cat;
            const targetCategory = document.getElementById(targetId);
            
            if (targetCategory) {
                targetCategory.classList.add('visible');
            }
        });
    });

    // Controle de lazy loading (fade-in)
    document.querySelectorAll('img').forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            // Quando a imagem carrega, aplica a classe
            img.addEventListener('load', () => img.classList.add('loaded'));
            // Se der erro, mostra igual pra não quebrar o layout
            img.addEventListener('error', () => img.classList.add('loaded')); 
        }
    });
});

// Envio do formulário de recrutamento para o WhatsApp (Suporta múltiplas telas)
function sendRecruitment(event) {
    event.preventDefault();
    
    // Verifica qual formulário disparou o evento para capturar os elementos corretos
    const isMenu = event.target.querySelector('#rec-name-menu') !== null;
    const suffix = isMenu ? '-menu' : '';
    
    const name = document.getElementById(`rec-name${suffix}`).value;
    const role = document.getElementById(`rec-role${suffix}`).value;
    const exp = document.getElementById(`rec-exp${suffix}`).value;
    
    const message = `Olá! Gostaria de me candidatar para a equipe Villa Dolce.\n\n` +
                    `*Nome:* ${name}\n` +
                    `*Vaga Pretendida:* ${role}\n` +
                    `*Experiência:* ${exp}`;
    
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/5517992101217?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
}