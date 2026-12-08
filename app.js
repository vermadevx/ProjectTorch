const menuNotif = document.querySelectorAll(".nav-menu, .notification");
const navMenu = document.querySelector(".nav-menu");
const menu = document.querySelector(".menu");
const funcBtn = document.querySelectorAll(".btn");


funcBtn.forEach(funcBtn => {
    funcBtn.addEventListener("mouseenter" ,() =>{
        funcBtn.style.cursor = "pointer";
        funcBtn.style.backgroundColor = "#4a4a4a";
    });
    funcBtn.addEventListener("mouseleave" ,() =>{
        funcBtn.style.backgroundColor = "#222222";

    });
});

menuNotif.forEach(menuNotif => {
    menuNotif.addEventListener("mouseleave", ()=>{
        menuNotif.style.backgroundColor = "black";
    });
});

navMenu.addEventListener("click" , ()=>{
    if(menu.style.display === "none"){
        menu.style.display = "block";
    }
    else{
        menu.style.display = "none";
    }
});