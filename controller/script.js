gsap.registerPlugin(ScrollTrigger);

//Anima no computador e se a pessoa não pediu menos movimento

gsap.matchMedia().add("(min-width:901px) and (prefers-reduced-motion: no-preference)",()=>{
    const foto = document.querySelector(".coluna-foto");
    const destino = document.querySelector("#destino");

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#sobre-mim",
            start: "top bottom",
            end: "top top",
            scrub: 1,// segue o scroll com leve suavidade
            invalidateOnRefresh: true  // recalcula se a janela mudar
        }
    });

    tl.to(foto, {
        x: ()=> destino.getBoundingClientRect().left - foto.getBoundingClientRect().left,
        y: ()=> destino.getBoundingClientRect().top - destino.getBoundingClientRect().top,
        rotationY: 360,
        transformPerspective: 100,
        ease: "none"
    }, "voo"); 
});