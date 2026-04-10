function mostrarContacto() {
document.getElementById("modal").classList.add("show");
}

function cerrarModal() {
document.getElementById("modal").classList.remove("show");
}

window.onclick = function(e) {
const modal = document.getElementById("modal");
if (e.target === modal) {
modal.classList.remove("show");
}
}

function toggleMenu() {
    const nav = document.getElementById("nav");
    nav.classList.toggle("show");
}