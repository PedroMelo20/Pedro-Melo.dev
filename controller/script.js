gsap.registerPlugin(ScrollTrigger);

const origem = document.querySelector('.main-foto');
const destino = document.querySelector('.destino-foto');

var tl = gsap.timeline({
    scrollTrigger: {
        trigger: '.sobre-mim',
        start: '0% 95%', // COMEÇA QUANDO A 2ª SEÇÃO APARECE
        end: '70% 50%',  // TERMINA QUANDO 70% DELA CHEGA AO MEIO DA TELA
        scrub: true,
        invalidateOnRefresh: true, 
    }
});

tl.to(
    '#minha_foto',
    {
        top: () => destino.getBoundingClientRect().top - origem.getBoundingClientRect().top, //Calcular os pixel a ficar distante entre o tamanho original e o destino
        left: () => destino.getBoundingClientRect().left - origem.getBoundingClientRect().left,
        width: () => destino.offsetWidth,
        height: () => destino.offsetHeight,
    },
    'imagem'
);

window.addEventListener('load', () => ScrollTrigger.refresh());
