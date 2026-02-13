var tl3 = gsap.timeline();

tl3.from(".head1 , .para1, .grd",{
    x:-30,
    opacity:0,
    delay:0.5,
    duration:0.5,
    stagger:0.1,
    ease: "back.out(1.7)"
})
var tl2 = gsap.timeline();

tl2.from(".pattta , .cardad , .carda h3 , .carda p",{
    x:-100,
    opacity:0,
    duration:3.4,
    scrollTrigger:
    {
        trigger:".cardad",
        scroller:"body",
        scrub:2,
        end:"top 35%",
    },
    stagger:0.4,
    ease: "back.out(1.7)",

})
tl2.from(".aik , .aik1 , .cta-banner , .cta-banner h2 , .cta-banner p",{
    x:-100,
    opacity:0,
    duration:3.4,
    scrollTrigger:
    {
        trigger:".aik",
        scroller:"body",
        scrub:2,
        end:"top 35%",
    },
    stagger:0.4,
    ease: "back.out(1.7)",

})