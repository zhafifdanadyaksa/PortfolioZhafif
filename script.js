window.addEventListener("scroll", () => {

    const navbar = document.querySelector("nav");

    if(window.scrollY > 50){
        navbar.style.boxShadow =
        "0 0 20px rgba(0,0,0,0.4)";
    }else{
        navbar.style.boxShadow = "none";
    }

});

console.log("Portfolio Ready!");