


//---------------------------------------------------------------------------------------------------------------------//

var tl3 = gsap.timeline();
tl3.from(".contact h2 ",{
    x:-30,
    opacity:0,
    delay:1.5,
    duration:0.5,
    stagger:0.2,
    ease: "back.out(1.7)"
})
tl3.from(".subtitle",{
    x:-30,
    opacity:0,
    delay:0,
    duration:0.5,
    stagger:0.1,
    ease: "back.out(1.7)"
})
tl3.from(".contact-form , .contact-form h3 , .contact-form input , .contact-form textarea ",{
    x:-30,
    opacity:0,
    delay:0,
    duration:0.5,
    stagger:0.1,
    ease: "back.out(1.7)"
})
tl3.from(".contact-info , .contact-info h3 , .contact-info p , .social-icons",{
    x:30,
    opacity:0,
    delay:0,
    duration:0.5,
    stagger:0.1,
    ease: "back.out(1.7)"
})
tl3.from(".whatsapp-float",{
    y:-5,
    opacity:0,
    delay:0,
    duration:1,
    stagger:0.1,
    ease: "back.out(2.7)"
})
