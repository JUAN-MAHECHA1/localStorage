const form = document.getElementById('formulario');
const input = document.getElementById('nombre');
const saludo = document.getElementById('saludo');
const btnEliminar = document.getElementById('borrar');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = input.value.trim();
    localStorage.setItem('usuario', nombre);

    if (nombre == "") {
        alert("No agregaste tu NOMBRE.");
        return;
    }

    saludo.textContent = "Bienvenido " + nombre;

    input.value = "";
});

document.addEventListener('DOMContentLoaded', () => {
    const usuarioGuardado = localStorage.getItem('usuario');

    if (usuarioGuardado) {
        saludo.textContent = "Bienvenido de nuevo " + usuarioGuardado;

    }


});


btnEliminar.addEventListener('click', () => {

    localStorage.removeItem('usuario');
    saludo.textContent = "Bienvenido Usuario Indefinido";
});

