

gsap.from(".contentss h1 , .contentss p , .btm",{
    x:-30,
    opacity:0,
    delay:1,
    duration:1,
    stagger:0.2,
    ease: "back.out(1.7)"
})



var tl2 = gsap.timeline();

tl2.from(".services , .services_box p",{
    y:-90,
    opacity:0,
    duration:1.4,
    scrollTrigger:
    {
        trigger:".services",
        scroller:"body",
        scrub:2,
        start:"top 90%",
        end:"top 30%",
    },
    ease: "back.out(1.7)",

})
tl2.from(".di , .bb_l",{
    x:-100,
    opacity:0,
    duration:2.4,
    scrollTrigger:
    {
        trigger:".di",
        scroller:"body",
        scrub:2,
        end:"top 35%",
    },
    stagger:0.4,
    ease: "back.out(1.7)",

})

tl2.from(".why-choose-us h2 , .subtitle",{
    y:-100,
    opacity:0,
    duration:1.4,
    scrollTrigger:
    {
        trigger:".why-choose-us",
        scroller:"body",
        scrub:2,
        start:"top 90%",
        end:"top 30%",
    },
    ease: "back.out(1.7)",

})
tl2.from(".features",{
    x:50,
    opacity:0,
    duration:2.4,
    scrollTrigger:
    {
        trigger:".features",
        scroller:"body",
        scrub:2,
        end:"top 35%",
    },
    stagger:0.4,
    ease: "back.out(1.7)",

})
tl2.from(".before-after h2 , .before-after p",{
    y:-100,
    opacity:0,
    duration:2.4,
    scrollTrigger:
    {
        trigger:".before-after",
        scroller:"body",
        scrub:2,
        end:"top 35%",
    },
    stagger:0.4,
    ease: "back.out(1.7)",

})
tl2.from(".slider-container",{
    x:-100,
    opacity:0,
    delay:1,
    duration:2.4,
    scrollTrigger:
    {
        trigger:".before-after",
        scroller:"body",
        scrub:2,
        end:"top 35%",
    },
    stagger:0.4,
    ease: "back.out(1.7)",

})
tl2.from(".special-offer , .special-offer h2 , .special-offer p , .price",{
    x:-100,
    opacity:0,
    duration:2.4,
    scrollTrigger:
    {
        trigger:".special-offer",
        scroller:"body",
        scrub:2,
        end:"top 35%",
    },
    stagger:0.4,
    ease: "back.out(1.7)",

})
tl2.from(".cta-banner h2 , .cta-banner p , .cta-banner a",{
    x:-100,
    opacity:0,
    duration:2.4,
    scrollTrigger:
    {
        trigger:".cta-banner",
        scroller:"body",
        scrub:2,
        end:"top 35%",
    },
    stagger:0.4,
    ease: "back.out(1.7)",

})
tl2.from(".footer-logo , .footer-section , .footer-bottom",{
    x:-100,
    opacity:0,
    duration:2.4,
    scrollTrigger:
    {
        trigger:".btno",
        scroller:"body",
        scrub:2,
        end:"top 35%",
    },
    stagger:0.4,
    ease: "back.out(1.7)",

})


//---------------------------------------------------------------------------------------------------------------------//

