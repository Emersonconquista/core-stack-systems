// Aguarda o carregamento do DOM
document.addEventListener('DOMContentLoaded', () => {

    // 1. Menu Mobile (Funcionalidade de abrir e fechar)
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navMenu.style.display = navMenu.style.display === 'block' ? 'none' : 'block';
            // Estilo simples para o menu mobile aparecer sobreposto
            if(navMenu.style.display === 'block') {
                navMenu.style.position = 'absolute';
                navMenu.style.top = '70px';
                navMenu.style.left = '0';
                navMenu.style.width = '100%';
                navMenu.style.background = '#0B0E14';
                navMenu.style.padding = '20px';
                navMenu.querySelector('ul').style.flexDirection = 'column';
                navMenu.querySelector('ul').style.gap = '20px';
            }
        });
    }

    // 2. Rolagem Suave (Smooth Scroll) para os links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                window.scrollTo({
                    top: target.offsetTop - 80, // Compensa o header fixo
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Efeito de Scroll no Header (Muda a cor ao rolar)
    window.addEventListener('scroll', () => {
        const header = document.querySelector('#main-header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    console.log("Core Stack Systems: Engine Iniciada com Sucesso.");
});