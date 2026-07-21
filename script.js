/*=========================================
        TYPING EFFECT
=========================================*/

var typed = new Typed(".typing", {

    strings: [
        "Python Developer",
        "Django Developer",
        "Frontend Developer",
        "Web Designer"
    ],

    typeSpeed: 100,

    backSpeed: 60,

    backDelay: 1500,

    loop: true

});


/*=========================================
        MOBILE MENU
=========================================*/

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){

        menuBtn.innerHTML='<i class="fas fa-times"></i>';

    }

    else{

        menuBtn.innerHTML='<i class="fas fa-bars"></i>';

    }

});


/*=========================================
        CLOSE MENU
=========================================*/

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

        menuBtn.innerHTML='<i class="fas fa-bars"></i>';

    });

});


/*=========================================
        ACTIVE NAVIGATION
=========================================*/

const sections=document.querySelectorAll("section");

const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-150;

const height=section.clientHeight;

if(pageYOffset>=top){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});


/*=========================================
        STICKY HEADER
=========================================*/

const header=document.querySelector("header");

window.addEventListener("scroll",()=>{

header.classList.toggle("sticky",window.scrollY>100);

});


/*=========================================
        BUTTON RIPPLE
=========================================*/

const buttons=document.querySelectorAll(".btn");

buttons.forEach(btn=>{

btn.addEventListener("mousemove",function(e){

const x=e.pageX-btn.offsetLeft;

const y=e.pageY-btn.offsetTop;

btn.style.setProperty("--x",x+"px");

btn.style.setProperty("--y",y+"px");

});

});


/*=========================================
        SCROLL TO TOP
=========================================*/

const scrollBtn=document.createElement("div");

scrollBtn.className="scrollTop";

scrollBtn.innerHTML='<i class="fas fa-arrow-up"></i>';

document.body.appendChild(scrollBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

scrollBtn.classList.add("show");

}

else{

scrollBtn.classList.remove("show");

}

});

scrollBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};