// Locomotive Scroll
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});


// GSAP Animation
function firstPageAnim() {
    var t1 = gsap.timeline();

    t1.from("#nav", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        ease: "expo.inOut"
    })
    .to(".boundingelem", {
        y: 0,
        stagger: 0.2,
        duration: 2,
        delay: -1,
        ease: "expo.inOut"
    })
    .from("#herofooter", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        delay: -1,
        ease: "expo.inOut"
    });
}

firstPageAnim();


// Mouse Follower
function circleMouseFollower() {
    window.addEventListener("mousemove", function (e) {
        document.querySelector("#minicircle").style.transform =
            `translate(${e.clientX}px, ${e.clientY}px)`;
    });
}

circleMouseFollower();
