// ============================================
// MENÚ PARA CELULAR
// ============================================

const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("show");
});


// ============================================
// CERRAR MENÚ AL HACER CLIC EN UN ENLACE
// ============================================

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("show");

    });

});


// ============================================
// BOTÓN DEL FORMULARIO
// ============================================

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("¡Gracias por tu mensaje! 💗");

    form.reset();

});