const links = document.querySelectorAll("#navbar a");

const menuBtn = document.getElementById("menu-btn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});


links.forEach(link => {
    link.addEventListener("mouseenter", () => {
        link.style.transform = "translateY(-3px)";
    });

    link.addEventListener("mouseleave", () => {
        link.style.transform = "translateY(0)";
    });
});

const heroImg = document.querySelector("#imgdiv img");

heroImg.addEventListener("mouseenter",()=>{

    heroImg.style.transform="scale(1.03)";
    heroImg.style.transition="0.5s";

});

heroImg.addEventListener("mouseleave",()=>{

    heroImg.style.transform="scale(1)";

});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-15px)";
        card.style.transition = "0.5s";
        card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.3)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";
        card.style.boxShadow = "none";

    });

});

const buttons = document.querySelectorAll(".card button");

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "scale(1.1)";
        btn.style.transition = "0.3s";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "scale(1)";

    });

});
const revealCards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

    revealCards.forEach(card => {

        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }

    });

});


const nutritionImg =
document.querySelector("#nutrition1 img");

nutritionImg.addEventListener("mouseenter",()=>{

    nutritionImg.style.transform="scale(1.05)";

});

nutritionImg.addEventListener("mouseleave",()=>{

    nutritionImg.style.transform="scale(1)";

});


const infoBoxes =
document.querySelectorAll(".info-box");

window.addEventListener("scroll",()=>{

    infoBoxes.forEach(box=>{

        const top =
        box.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            box.style.opacity="1";
            box.style.transform="translateY(0)";

        }

    });

});

const links =
document.querySelectorAll(".info-box a");

links.forEach(link=>{

    link.addEventListener("mouseenter",()=>{

        link.style.letterSpacing="1px";
        link.style.transition="0.3s";

    });

    link.addEventListener("mouseleave",()=>{

        link.style.letterSpacing="0";

    });

});

const consultationBtn =
document.querySelector(".coach-right button");

consultationBtn.addEventListener("click", () => {
    alert("Consultation Booking Coming Soon!");
});


const recipeImages =
document.querySelectorAll(".recipe-gallery img");

recipeImages.forEach((img)=>{

    img.addEventListener("mouseenter",()=>{

        img.style.opacity="0.8";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.opacity="1";

    });

});

const subscribeBtn =
document.getElementById("subscribeBtn");

subscribeBtn.addEventListener("click",()=>{

    const email =
    document.getElementById("email").value;

    if(email===""){
        alert("Please enter your email");
    }
    else{
        alert("Thank you for subscribing!");
    }

});