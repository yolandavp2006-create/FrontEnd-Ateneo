import { API } from "./api.js";
const apiDash = new API();

const token = localStorage.getItem('adminToken');
const tbodySocios = document.querySelector("#tabla-socios");
const logoutB = document.querySelector("#btn-logout");

const mostrarSocios = async () => {
    const respuestaAPI = await apiDash.getSocios();

    // Verificamos qué nos está devolviendo la API en la consola
    console.log("Respuesta de la API:", respuestaAPI);

    // Si la API falló y devolvió false, salimos
    if (!respuestaAPI) return;

    // Como sabemos que la API nos devuelve un objeto con .data, 
    // cogemos directamente esa propiedad que es donde está la lista (Array) de verdad
    const listaSocios = respuestaAPI.data;

    // La API nos manda los usuarios desde el más nuevo al más viejo (3, 2, 1).
    // Con esta línea sencilla, le damos la vuelta entera a la lista para verlos del 1 al 3:
    listaSocios.reverse();

    tbodySocios.innerHTML = "";

    listaSocios.forEach(socio => {
        
        // Creamos una variable normal para guardar los apellidos juntos
        let apellidosCompletos = socio.apellido1;
        
        // Si tiene un segundo apellido, se lo sumamos usando un if normal
        if (socio.apellido2 !== null) {
            apellidosCompletos = apellidosCompletos + " " + socio.apellido2;
        }

        tbodySocios.innerHTML += `
            <tr>
                <td>${socio.id}</td>
                <td>${socio.nombre}</td>
                <td>${apellidosCompletos}</td>
                <td>${socio.nif}</td>
                <td>${socio.email}</td>
            </tr>
        `;
    });


};


if (!token) {
    alert("No tienes permiso para ver esta página. Inicie sesión.");
    window.location.href = "formulario.html";
} else {
    mostrarSocios();
}

logoutB.addEventListener('click', (e) => {
    // 1. Borramos el token del navegador
    localStorage.removeItem('adminToken');
    
    // 2. Redirigimos al usuario a la pantalla de login
    window.location.href = "formulario.html";
});