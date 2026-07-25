// ------ Cart Alert --------
    const buttons = document.querySelectorAll(".add-to-cart");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            alert("Product added to cart!");
        });
    });



// ----- Login ------
function openLogin(){
    setTimeout(() => {
        window.location.href = "loginpg.html";
    }, 1000); // 1 second delay
}

//------Scroll--------

window.addEventListener("scroll", function() {

    const navbar = document.querySelector(".custom-navbar");

    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }else{
        navbar.classList.remove("scrolled");
    }

});
