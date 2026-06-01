const boton = document.getElementById("btn-saludo");
let saludoMostrado = false;

const botonName = document.getElementById("btn-nombre");
let nombreMostrado = false;

boton.addEventListener("click", function() {
    const seccionContacto = document.getElementById("contacto");

    if (!saludoMostrado) {
        const mensaje = document.createElement("p");
        mensaje.textContent = "Gracias por visitar mi perfil. Espero que volvamos a vernos!";
        mensaje.style.color = "#27ae60";
        mensaje.style.fontWeight = "bold";
        seccionContacto.appendChild(mensaje);

        boton.textContent = "Saludo enviado";
        boton.disabled = true;
        boton.style.backgroundColor = "#7f8c8d";

        saludoMostrado = true;
    }
});

botonName.addEventListener("click", function() {

    if (!nombreMostrado) {
        const name = document.querySelector("h1");
        name.textContent = "René Alejandro Salgado Uresti";
        name.style.color = "#27ae60";
        name.style.fontWeight = "bold";
        h1.appendChild(name);

        botonName.textContent = "Nombre Mostrado";
        botonName.disabled = true;
        botonName.style.backgroundColor = "#7f8c8d";

        nombreMostrado = true;
    }
});

