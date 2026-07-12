/* ==========================================
   MENU HAMBURGER
========================================== */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});


/* ==========================================
   TUTUP MENU SAAT LINK DIKLIK
========================================== */

const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

    });

});


/* ==========================================
   NAVBAR BERUBAH SAAT SCROLL
========================================== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.boxShadow = "0 5px 15px rgba(25,23,36,.1)";
        navbar.style.transition = ".3s";

    }else{

        navbar.style.boxShadow = "none";

    }

});


/* ==========================================
   FADE IN SAAT SCROLL
========================================== */

const sections = document.querySelectorAll(
"section"
);

function showSection(){

    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section=>{

        const sectionTop = section.getBoundingClientRect().top;

        if(sectionTop < triggerBottom){

            section.classList.add("show");

        }

    });

}

window.addEventListener("scroll",showSection);

showSection();


/* ==========================================
   TAMBAHKAN CLASS FADE OTOMATIS
========================================== */

sections.forEach(section=>{

    section.classList.add("fade");

});


/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const tujuan=document.querySelector(this.getAttribute("href"));

if(tujuan){

tujuan.scrollIntoView({

behavior:"smooth"

});

}

});

});

emailjs.init({
    publicKey: "H2k3mTfSh4ne7QOQl",
});

/* ==========================================
   VALIDASI FORM
========================================== */

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        alert("Silakan lengkapi semua data terlebih dahulu.");
        return;
    }

    emailjs.send(
        "service_bblh4rj",
        "template_4v67zk4",
        {
            name: name,
            email: email,
            message: message
        }
    )
    .then(function () {
        alert("Pesan berhasil dikirim!");
        form.reset();
    })
    .catch(function (error) {
        console.error(error);
        alert("Pesan gagal dikirim.");
    });
});


/* ==========================================
   EFEK HOVER CARD
========================================== */

const cards = document.querySelectorAll(".portfolio-card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-8px)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0)";

});

});


/* ==========================================
   SCROLL ACTIVE MENU
========================================== */

const menuLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll",()=>{

let current = "";

sections.forEach(section=>{

const sectionTop = section.offsetTop - 120;

if(pageYOffset >= sectionTop){

current = section.getAttribute("id");

}

});

menuLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});


/* ==========================================
   TYPING EFFECT NAMA
========================================== */

const nameText = "Mhd. Hidayat";

const typing = document.getElementById("typing-name");

let charIndex = 0;

function typeAnimation(){

    typing.textContent = nameText.substring(0, charIndex++);

    if(charIndex <= nameText.length){

        setTimeout(typeAnimation, 110);

    }else{

        typing.classList.add("blink-cursor");

    }

}

typing.textContent = "";
setTimeout(typeAnimation, 500);


/*=========================
 IMAGE POPUP
=========================*/

const images = document.querySelectorAll(".portfolio-img");
const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close");

images.forEach(img =>{

    img.addEventListener("click",()=>{

        modal.style.display="flex";
        modalImage.src=img.src;

    });

});

closeBtn.onclick=function(){

    modal.style.display="none";

}

modal.onclick=function(e){

    if(e.target===modal){

        modal.style.display="none";

    }

}


/* ==========================================
   DARK MODE TOGGLE
========================================== */

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");
const themeColorMeta = document.getElementById("theme-color-meta");
const htmlEl = document.documentElement;

const LIGHT_COLOR = "#F4F8FC";
const DARK_COLOR = "#0A1120";

function applyThemeIcon(theme){

    if(theme === "dark"){
        themeIcon.classList.remove("fa-moon");
        themeIcon.classList.add("fa-sun");
        themeColorMeta.setAttribute("content", DARK_COLOR);
    }else{
        themeIcon.classList.remove("fa-sun");
        themeIcon.classList.add("fa-moon");
        themeColorMeta.setAttribute("content", LIGHT_COLOR);
    }

}

const currentTheme = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
applyThemeIcon(currentTheme);

themeToggle.addEventListener("click", () => {

    const isDark = htmlEl.getAttribute("data-theme") === "dark";

    if(isDark){
        htmlEl.removeAttribute("data-theme");
        localStorage.setItem("theme","light");
        applyThemeIcon("light");
    }else{
        htmlEl.setAttribute("data-theme","dark");
        localStorage.setItem("theme","dark");
        applyThemeIcon("dark");
    }

});
