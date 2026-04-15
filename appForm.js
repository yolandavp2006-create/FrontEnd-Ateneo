import { API } from "./api.js";
const apiForm = new API();

const usuarioBox = document.querySelector("#usuario");
const contraseñaBox = document.querySelector("#contraseña");
const submit = document.querySelector("#submit");


submit.addEventListener('click', async (e) => {
    const credenciales = {
        "username": usuarioBox.value,
        "password": contraseñaBox.value
    }

    const ok = await apiForm.login(credenciales);
    if (ok) {
        console.log("Login Correcto.");
        window.location.href = "dashboard.html";
    }
    else {
        console.log("Login Incorrecto. Credenciales inválidas.");
    }
});

