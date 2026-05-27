//Importamos la clase de la API
import { API } from "./api.js";
const apiForm = new API();

const usuarioBox = document.querySelector("#usuario");
const contraseñaBox = document.querySelector("#contraseña");
const submit = document.querySelector("#submit");

//Este será el evento que capturará el click en el botón de Iniciar sesión
submit.addEventListener('click', async (e) => {
    //Guardamos las credenciales en un OL
    const credenciales = {
        "username": usuarioBox.value,
        "password": contraseñaBox.value
    }

    //Guardamos el output(true/false) del método que nos da las credenciales
    const ok = await apiForm.login(credenciales);
    //Si da true, te redirecciona al documento donde se cargará la tabla de socios
    if (ok) {
        console.log("Login Correcto.");
        window.location.href = "dashboard.html";
    }
    //En caso de dar false, mostrará en consola un mensaje de error
    else {
        console.log("Login Incorrecto. Credenciales inválidas.");
    }
});

