var tl = gsap.timeline();

tl.from(".logo h1 , .logo img",{
    y:-30,
    opacity:0,
    delay:0.5,
    duration:1,
    stagger:0.2,
    ease: "back.out(1.7)"
})

tl.from("nav ul li" ,{
    y:-30,
    opacity:0,
    duration:0.5,
    stagger:0.1,
    ease: "back.out(1.7)"
})
gsap.from(".menu-btn img" ,{
    x:30,
    opacity:0,
    delay:1.4,
    duration:0.5,
    ease: "back.out(1.7)"
})


const nav = document.querySelector('nav')
window.addEventListener('scroll', fixNav)

function fixNav() {
    if (window.scrollY > 20) {
        nav.classList.add('active')
    } else {
        nav.classList.remove('active')
    }
}