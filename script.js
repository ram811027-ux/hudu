const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function Firstpage(){
    var t1 = gsap.timeline();
    t1.from("#navbar",{
        y: '-10',
        opacity:0,
        duration:1.5,
        ease: Expo.easeInout
    })
    .to(".bounding .headingbounding,#smallheading .bounding .headingbounding,#blockbox h5",{
        y: '0',
        ease: Expo.easeInout,
        duration:1.5,
        delay:-1,
        stagger:.2
    })
    .from("#herofooter",{
        y: '10',
        opacity:0,
        duration:1.5,
        delay:-1,
        ease: Expo.easeInout
    })
}

function circleMouseFollower(){
    window.addEventListener("mousemove", function(dets){
       this.document.querySelector("#minicircle").style.transform = `translate(${dets.clientX}px, ${dets.clientY}px)`;
    });
}
circleMouseFollower();
Firstpage();



document.querySelectorAll(".element").forEach(function(elem){
    var rotate = 0;
    var diffrot = 0;

    elem.addEventListener("mouseleave", function(dets){
        gsap.to(elem.querySelector("img"),{
            opacity: 0,
            ease: Power3,  
        });
});

    elem.addEventListener("mousemove", function(dets){
    var diff = dets.clientY - elem.getBoundingClientRect().top;
        diffrot = dets.clientX - rotate;
        rotate = dets.clientX;
        gsap.to(elem.querySelector("img"),{
            opacity: 1,
            ease: Power3,
            top: diff,
            left: dets.clientX,
            rotate: gsap.utils.clamp(-20,20 ,diffrot*.5 )
        });
});

});