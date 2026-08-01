/*==================================================
                PRELOADER
==================================================*/

window.addEventListener("load", () => {

    const preloader = document.getElementById("preloader");

    preloader.style.opacity = "0";

    setTimeout(() => {

        preloader.style.display = "none";

    }, 600);

});


/*==================================================
                MOBILE MENU
==================================================*/

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuBtn.classList.toggle("open");

});


document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/*==================================================
                TYPING EFFECT
==================================================*/

const words = [

    "Cybersecurity Enthusiast",

    "Python Developer",

    "Full Stack Learner",

    "IoT Explorer",

    "Blockchain Enthusiast"

];

let wordIndex = 0;

let letterIndex = 0;

let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, letterIndex++);

        if (letterIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1800);

            return;

        }

    } else {

        typing.textContent = currentWord.substring(0, letterIndex--);

        if (letterIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);

}

typeEffect();

/*==================================================
            GLITCH EFFECT
==================================================*/

const heroName = document.querySelector(".hero h1");

// Store the original text
const originalText = heroName.textContent;

// Set data-text for CSS glitch effect
heroName.setAttribute("data-text", originalText);

setInterval(() => {

    heroName.classList.add("glitch");

    setTimeout(() => {

        heroName.classList.remove("glitch");

    }, 180);

}, 4000);

/*==================================================
                CUSTOM CURSOR
==================================================*/

const cursor = document.querySelector(".cursor");

const cursor2 = document.querySelector(".cursor2");

document.addEventListener("mousemove", e => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    cursor2.style.left = e.clientX + "px";
    cursor2.style.top = e.clientY + "px";

});


document.querySelectorAll("a,button").forEach(item => {

    item.addEventListener("mouseenter", () => {

        cursor.style.transform = "translate(-50%,-50%) scale(1.8)";

        cursor2.style.transform = "translate(-50%,-50%) scale(1.6)";

    });

    item.addEventListener("mouseleave", () => {

        cursor.style.transform = "translate(-50%,-50%) scale(1)";

        cursor2.style.transform = "translate(-50%,-50%) scale(1)";

    });

});


/*==================================================
                SCROLL REVEAL
==================================================*/

const revealElements = document.querySelectorAll(".reveal");

function reveal() {

    revealElements.forEach(item => {

        const top = item.getBoundingClientRect().top;

        const height = window.innerHeight;

        if (top < height - 120) {

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();


/*==================================================
                ACTIVE NAVBAR
==================================================*/

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*==================================================
                SKILL BARS
==================================================*/

const progressBars = document.querySelectorAll(".skill-progress");

function animateSkills() {

    progressBars.forEach(bar => {

        const value = bar.getAttribute("data-progress");

        const top = bar.getBoundingClientRect().top;

        if (top < window.innerHeight - 50) {

            bar.style.width = value + "%";

        }

    });

}

window.addEventListener("scroll", animateSkills);

animateSkills();


/*==================================================
                BACK TO TOP
==================================================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 600) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
/*==================================================
            MATRIX RAIN BACKGROUND
==================================================*/

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
"アァカサタナハマヤャラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const fontSize = 16;

const columns = canvas.width / fontSize;

const drops = [];

for(let i=0;i<columns;i++){

    drops[i]=1;

}

function matrixRain(){

    ctx.fillStyle="rgba(5,8,22,0.08)";
    ctx.fillRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="#00F5FF";
    ctx.font=fontSize+"px monospace";

    for(let i=0;i<drops.length;i++){

        const text=letters.charAt(
            Math.floor(Math.random()*letters.length)
        );

        ctx.fillText(text,i*fontSize,drops[i]*fontSize);

        if(
            drops[i]*fontSize>canvas.height &&
            Math.random()>0.975
        ){

            drops[i]=0;

        }

        drops[i]++;

    }

}

setInterval(matrixRain,35);

window.addEventListener("resize",()=>{

canvas.width=window.innerWidth;
canvas.height=window.innerHeight;

});
/*==================================================
            SECTION FADE
==================================================*/

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},{
threshold:.15
});

document.querySelectorAll("section").forEach(sec=>{

observer.observe(sec);

});
/*==================================================
            RANDOM GLOW
==================================================*/

setInterval(()=>{

document.body.style.filter=

`brightness(${0.98+Math.random()*0.05})`;

},250);

/*==================================================
            FLOATING DOTS
==================================================*/

for(let i=0;i<35;i++){

const dot=document.createElement("span");

dot.className="particle";

dot.style.left=Math.random()*100+"vw";

dot.style.animationDelay=Math.random()*10+"s";

dot.style.animationDuration=

5+Math.random()*8+"s";

document.body.appendChild(dot);

}
/*==================================================
            TERMINAL EFFECT
==================================================*/

const terminal=document.querySelector(".terminal-body");

terminal.style.opacity=0;

setTimeout(()=>{

terminal.style.opacity=1;

terminal.style.transition="2s";

},1000);
/*==================================================
            BOOT SEQUENCE
==================================================*/

window.onload=()=>{

const loader=document.querySelector(".loader h2");

const words=[

"Initializing",

"Loading Modules",

"Connecting",

"Decrypting",

"Access Granted"

];

let i=0;

const interval=setInterval(()=>{

loader.innerHTML=words[i];

i++;

if(i===words.length){

clearInterval(interval);

}

},450);

}