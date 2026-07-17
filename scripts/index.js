const menu = document.getElementById("navMenu");
const menuBtn = document.getElementById("menuToggle");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
});


const darkButton = document.createElement("button");

darkButton.innerHTML = "🌙";
darkButton.className = "btn btn-outline";
darkButton.style.marginLeft = "10px";

document.querySelector(".nav-buttons").appendChild(darkButton);

darkButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        darkButton.innerHTML = "☀️";
    }else{
        darkButton.innerHTML = "🌙";
    }

});


const elements = document.querySelectorAll(
".feature-card,.dashboard-card,.cta"
);

function reveal(){

    elements.forEach(el=>{

        const top = el.getBoundingClientRect().top;

        if(top < window.innerHeight-100){

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();


window.addEventListener("scroll",()=>{

    const header=document.querySelector(".header");

    if(window.scrollY>30){

        header.style.boxShadow="0 12px 30px rgba(0,0,0,.15)";

    }else{

        header.style.boxShadow="0 8px 20px rgba(0,0,0,.08)";

    }

});