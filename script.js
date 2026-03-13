function showCars() {
    document.getElementById("cars").scrollIntoView({
        behavior: "smooth"
    });
}

document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! We will contact you soon.");
});