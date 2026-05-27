//Importamos la clase de la API
//Aquí cargaremos los datos en la página donde se verá la tabla
import { API } from "./api.js";
const apiDash = new API();

//------------------------------------------REFERENCIAS------------------------------------------
//Guardamos el token del localStorage en una constante
const token = localStorage.getItem('adminToken');
//Dashboard
const tbodySocios = document.querySelector("#tabla-socios");
const logoutB = document.querySelector("#btn-logout");
const btnAdd = document.querySelector("#btn-aniadir");

//Modal edición/añadir/mostrar datos
const modal = document.querySelector("#modal");
const btnCerrarModal = document.querySelector("#btn-cerrar-modal");
const modalTitulo = document.querySelector("#modal-titulo");
const camposSocio = document.querySelector("#campos-socio");
const camposBaja = document.querySelector("#campos-baja");

// Elementos de Baja
const inputMotivo = document.querySelector("#motivoBaja");
const btnConfirmar = document.querySelector("#confirmar");

//Elementos de Añadir/Editar/Mostrar
const inputNombre = document.querySelector("#nombreSocio");
const inputAp1 = document.querySelector("#apellido1Socio");
const inputAp2 = document.querySelector("#apellido2Socio");
const inputNif = document.querySelector("#nifSocio");
const inputFecNac = document.querySelector("#fecNac");
const inputlugNac = document.querySelector("#lugNac");
const inputMail = document.querySelector("#mailSocio");
const btnGuardar = document.querySelector("#guardar");
const inputCiudad = document.querySelector("#ciudad");
const inputDomicilio = document.querySelector("#domicilio");
const inputCodPost = document.querySelector("#codPostal");
const inputNum = document.querySelector("#numTlf");
//Variable global para guardar la ID del socio al que le vamos a dar de baja
let socioId = null;
//-----------------------------------------------------------------------------------------------


//--------------------------------------------EVENTOS--------------------------------------------
//Evento del botón de cerrar modal (la X)
btnCerrarModal.addEventListener('click', (e) => {
    modal.classList.remove('show');
});

//Evento del botón de añadir socio
btnAdd.addEventListener('click', (e) => {
    //Ponemos el valor del idSocio en null para poder añadir uno
    socioId = null;
    
    //Reseteamos los campos
    inputNombre.value = "";
    inputAp1.value = "";
    inputAp2.value = "";
    inputNif.value = "";
    inputFecNac.value = "";
    inputlugNac.value = "";
    inputCiudad.value = "";
    inputDomicilio.value = "";
    inputCodPost.value = "";
    inputNum.value = "";
    inputMail.value = "";

    //Rehabilitamos los inputs por si se habían deshabilitado en "Mostrar datos"
    inputNombre.disabled = false;
    inputAp1.disabled = false;
    inputAp2.disabled = false;
    inputNif.disabled = false;
    inputFecNac.disabled = false;
    inputlugNac.disabled = false;
    inputCiudad.disabled = false;
    inputDomicilio.disabled = false;
    inputCodPost.disabled = false;
    inputNum.disabled = false;
    inputMail.disabled = false;

    //Nos aseguramos de volver a mostrar el botón
    btnGuardar.style.display = 'block';

    //Configuramos qué partes del modal se muestran
    camposSocio.style.display = 'block';
    camposBaja.style.display = 'none';
    btnConfirmar.style.display = 'none';

    //Mostramos el modal de editar y le cambiamos el título a Añadir socio
    modal.classList.add('show');
    modalTitulo.textContent = 'Añadir socio';
});

//Evento del botón confirmar del motivo de baja
btnConfirmar.addEventListener('click', async (e) => {
    if (!socioId) return; //Si no hay ID, no hacemos nada
    
    const motivo = inputMotivo.value;
    const exitoBaja = await apiDash.darBaja(socioId, motivo);
    
    if (exitoBaja) {
        modal.classList.remove('show');
        inputMotivo.value = ""; //Limpiamos el input para la próxima vez
        mostrarSocios();
        socioId = null; //Reseteamos la ID
    }
});

//Evento del botón Guardar del modal de Editar/Añadir Socio
btnGuardar.addEventListener('click', async (e) => {
    let exito;
    
    //Si tenemos una ID guardada, estamos en el modo "Editar"
    if (socioId !== null) {
        exito = await apiDash.editarSocio(
            socioId, 
            inputNombre.value, 
            inputAp1.value, 
            inputAp2.value, 
            inputNif.value, 
            inputFecNac.value, 
            inputlugNac.value, 
            inputCiudad.value, 
            inputDomicilio.value, 
            inputCodPost.value, 
            inputNum.value, 
            inputMail.value
        );
    } else {
        //Si no (si es null), estamos en el modo "Añadir"
        exito = await apiDash.crearSocio(
            null, //No necesita la id
            inputNombre.value, 
            inputAp1.value, 
            inputAp2.value, 
            inputNif.value, 
            inputFecNac.value, 
            inputlugNac.value, 
            inputCiudad.value, 
            inputDomicilio.value, 
            inputCodPost.value, 
            inputNum.value, 
            inputMail.value
        );
    }
    
    if (exito) {
        modal.classList.remove('show');
        //Vaciamos todos los campos para el siguiente socio
        inputNombre.value = "";
        inputAp1.value = "";
        inputAp2.value = "";
        inputNif.value = "";
        inputFecNac.value = "";
        inputlugNac.value = "";
        inputCiudad.value = "";
        inputDomicilio.value = "";
        inputCodPost.value = "";
        inputNum.value = "";
        inputMail.value = "";
        
        socioId = null; //Reseteamos la ID
        mostrarSocios(); //Recargamos la tabla para ver los cambios
    }
});

//Creamos el EventListener del botón de cerrar sesión, en el que borraremos el token del localStorage
logoutB.addEventListener('click', (e) => {
    //Aquí lo borramos
    localStorage.removeItem('adminToken');
    
    //Aquí redirigimos a la página de inicio de sesión
    window.location.href = "formulario.html";
});
//-----------------------------------------------------------------------------------------------


//-------------------------------------FUNCIÓN MOSTRAR SOCIOS------------------------------------
const mostrarSocios = async () => {
    //Guardamos la respuesta del servidor
    const respuestaAPI = await apiDash.getSocios();

    //Verificamos qué nos está devolviendo la API en la consola
    console.log("Respuesta de la API:", respuestaAPI);

    //Si la API ha fallado y ha devuelto false, salimos de la función
    if (!respuestaAPI) return;

    //Como sabemos que la API nos devuelve un objeto con .data, 
    //cogemos directamente esa propiedad que es donde está la lista (array) de verdad
    const listaSocios = respuestaAPI.data;

    //La API nos manda los usuarios desde el más nuevo al más viejo (3, 2, 1).
    //Con esta línea, le damos la vuelta entera a la lista para verlos en orden ascendente:
    listaSocios.reverse();

    //Borramos todo lo que puede haber en el tbody
    tbodySocios.innerHTML = "";

    //Por cada socio en la lista, cargamos sus datos en la tabla
    listaSocios.forEach(socio => {
        
        //Creamos una variable normal para guardar los apellidos juntos (ya que aparecen como
        //dos apellidos separados)
        let apellidosCompletos = socio.apellido1;
        
        //Si tiene un segundo apellido, se lo sumamos usando un if (así no nos aparecerá null en caso
        //de no existir un segundo)
        if (socio.apellido2 !== null) {
            apellidosCompletos = apellidosCompletos + " " + socio.apellido2;
        }

        const filaSocio = document.createElement("tr");

        //Creamos una variable para los botones que cambiarán dependiendo del estado actual
        let botonesEstado = "";
        const estadoSocio = socio.estado;
        let botonCarnet = "";

        if (estadoSocio === "NO_CONFIRMADO") {
            botonesEstado = `<button class="btn-confirmar-socio">Forzar confirmación</button>`;
        } else if (estadoSocio === "CONFIRMADO") {
            botonesEstado = `<button class="btn-aprobar">Aprobar</button>`;
        } else if (estadoSocio === "APROBADO") {
            botonesEstado = `<button class="btn-activar">Activar Cuota</button>`;
        } else if (estadoSocio === "ACTIVO") {
            botonesEstado = `<button class="btn-baja">Dar de Baja</button>`;
            botonCarnet = `<button class="btn-carnet">Generar carnet</button>`;
        } else if (estadoSocio === "BAJA") {
            botonesEstado = `<button class="btn-reing">Reingreso</button>`;
        }

        //Usamos plantillas (backticks ` ) para escribir el HTML directamente. 
        //Es mucho más visual y fácil de leer. Introducimos las variables con ${ }
        filaSocio.innerHTML = `
            <td>${socio.id}</td>
            <td>${socio.nombre}</td>
            <td>${apellidosCompletos}</td>
            <td>${socio.nif}</td>
            <td>${socio.email}</td>
            <td class="estado-col" data-estado="${socio.estado}">${socio.estado}</td>
            <td>
                ${botonesEstado}
                <button class="btn-editar">Editar</button>
                <button class="btn-revertir">Revertir</button>
                <button class="btn-eliminar">Eliminar</button>
                <button class="btn-ficha">Generar Ficha</button>
                ${botonCarnet}
                <button class="btn-datos">Mostrar datos</button>
            </td>
        `;

        //Referenciamos todos los botones para poder agregarles los eventos
        const btnConf = filaSocio.querySelector(".btn-confirmar-socio"); // El tuyo nuevo
        const btnAp = filaSocio.querySelector(".btn-aprobar");
        const btnAct = filaSocio.querySelector(".btn-activar");
        const btnBaja = filaSocio.querySelector(".btn-baja");
        const btnRev = filaSocio.querySelector(".btn-revertir");
        const btnDel = filaSocio.querySelector(".btn-eliminar");
        const btnReing = filaSocio.querySelector(".btn-reing");
        const btnFicha = filaSocio.querySelector(".btn-ficha");
        const btnDatos = filaSocio.querySelector(".btn-datos");
        const btnCarnet = filaSocio.querySelector(".btn-carnet");

        //IMPORTANTE: Como ahora algunos botones no existen siempre, usamos "if (boton)" para evitar que salte un error
        if (btnConf) {
            btnConf.addEventListener('click', async (e) => {
                const exito = await apiDash.confirmarSocio(socio.id);
                if (exito) mostrarSocios(); 
            });
        }

        //Evento del botón Aprobar
        if (btnAp) {
            btnAp.addEventListener('click', async (e) => {
                const exito = await apiDash.aprobarSocio(socio.id);
                if (exito) mostrarSocios(); // Recargamos la tabla para ver el nuevo estado
            });
        }

        //Evento del botón Reingreso
        if (btnReing) {
            btnReing.addEventListener('click', async (e) => {
                const exito = await apiDash.reingresoSocio(socio.id);
                if (exito) mostrarSocios();
            });
        }

        //Evento del botón Generar Ficha (este siempre sale, no hace falta if)
        btnFicha.addEventListener('click', async (e) => {
            await apiDash.generarFicha(socio.id);
        });

        //Evento del botón Generar Carnet (solo sale para socios activos, por eso va dentro del if de estado ACTIVO)
        if (btnCarnet) {
            btnCarnet.addEventListener('click', async (e) => {
                await apiDash.generarCarnet(socio.id);
            });
        }

        //Evento del botón Revertir (este siempre sale, no hace falta if)
        btnRev.addEventListener('click', async (e) => {
            const exito = await apiDash.revertir(socio.id);
            if (exito) mostrarSocios();
        });

        //Evento del botón Editar (este siempre sale, no hace falta if)
        const btnEdit = filaSocio.querySelector(".btn-editar");
        btnEdit.addEventListener('click', (e) => {
            //Guardamos la ID
            socioId = socio.id;
            
            //Cambiamos el titulo del modal a Editar socio
            modalTitulo.textContent = 'Editar socio';

            //Rellenamos los campos del modal con los datos actuales del socio
            inputNombre.value = socio.nombre;
            inputAp1.value = socio.apellido1;
            if (socio.apellido2 == null) {
                inputAp2.value = "";
            } else {
                inputAp2.value = socio.apellido2;
            }
            inputNif.value = socio.nif;
            inputMail.value = socio.email;
            inputCodPost.value = socio.codigo_postal;
            inputCiudad.value = socio.ciudad;
            inputDomicilio.value = socio.domicilio;
            //Cortamos los primeros 10 caracteres (YYYY-MM-DD) del formato largo
            if (socio.fecha_nacimiento) {
                inputFecNac.value = socio.fecha_nacimiento.substring(0, 10);
            } else {
                inputFecNac.value = "";
            }
            inputNum.value = socio.telefono;
            inputlugNac.value = socio.lugar_nacimiento;
            
            //Rehabilitamos los inputs por si se deshabilitaron en "Mostrar datos"
            inputNombre.disabled = false;
            inputAp1.disabled = false;
            inputAp2.disabled = false;
            inputNif.disabled = false;
            inputFecNac.disabled = false;
            inputlugNac.disabled = false;
            inputCiudad.disabled = false;
            inputDomicilio.disabled = false;
            inputCodPost.disabled = false;
            inputNum.disabled = false;
            inputMail.disabled = false;

            //Mostramos el botón de guardar de nuevo
            btnGuardar.style.display = 'block';

            //Configuramos qué partes del modal se muestran
            camposSocio.style.display = 'block';
            camposBaja.style.display = 'none';
            btnConfirmar.style.display = 'none';
            
            modal.classList.add('show');
        });

        //Evento del botón Mostrar datos (este siempre sale, no hace falta if)
        btnDatos.addEventListener('click', (e) => {
            //Guardamos la ID
            socioId = socio.id;
            
            //Cambiamos el titulo del modal a Datos
            modalTitulo.textContent = 'Datos del socio';

            //Rellenamos los campos del modal con los datos actuales del socio
            inputNombre.value = socio.nombre;
            inputNombre.disabled = true;
            inputAp1.value = socio.apellido1;
            inputAp1.disabled = true;
            if (socio.apellido2 == null) {
                inputAp2.value = "";
            } else {
                inputAp2.value = socio.apellido2;
            }
            inputAp2.disabled = true;
            inputNif.value = socio.nif;
            inputNif.disabled = true;
            inputMail.value = socio.email;
            inputMail.disabled = true;
            inputCodPost.value = socio.codigo_postal;
            inputCodPost.disabled = true;
            inputCiudad.value = socio.ciudad;
            inputCiudad.disabled = true;
            inputDomicilio.value = socio.domicilio;
            inputDomicilio.disabled = true;
            //Cortamos los primeros 10 caracteres (YYYY-MM-DD) del formato largo
            if (socio.fecha_nacimiento) {
                inputFecNac.value = socio.fecha_nacimiento.substring(0, 10);
            } else {
                inputFecNac.value = "";
            }
            inputFecNac.disabled = true;
            inputNum.value = socio.telefono;
            inputNum.disabled = true;
            inputlugNac.value = socio.lugar_nacimiento;
            inputlugNac.disabled = true;

            btnGuardar.style.display = 'none';

            //Configuramos qué partes del modal se muestran
            camposSocio.style.display = 'block';
            camposBaja.style.display = 'none';
            btnConfirmar.style.display = 'none';

            modal.classList.add('show');
        });

        //Evento del botón Activar Socio
        if (btnAct) {
            btnAct.addEventListener('click', async (e) => {
                const exito = await apiDash.activarSocio(socio.id);
                if (exito) mostrarSocios(); //Recargamos la tabla para ver el nuevo estado
            });
        }

        //Evento del botón Dar de Baja
        if (btnBaja) {
            btnBaja.addEventListener('click', (e) => {
                socioId = socio.id; //Asignamos la ID a la variable global
                
                modalTitulo.textContent = 'Introduzca el motivo de la baja:';
                
                //Configuramos qué partes del modal se muestran
                camposSocio.style.display = 'none';
                camposBaja.style.display = 'block';
                btnGuardar.style.display = 'none';
                btnConfirmar.style.display = 'inline-block';

                modal.classList.add('show');
            });
        }
        
        //Evento del botón Eliminar (este siempre sale, no hace falta if)
        btnDel.addEventListener('click', async (e) => {
            const confirmar = confirm("¿Estás seguro de que quieres eliminarlo? Esta acción no se puede deshacer.");
            if (confirmar) {
                await apiDash.eliminarSocio(socio.id);
                mostrarSocios();
            } else {
                console.log("Acción cancelada.");
            }
        });

        tbodySocios.append(filaSocio);
    });
};
//-----------------------------------------------------------------------------------------------


//Por si acaso, creamos esta condicional para que una persona sin el adminToken no pueda ver los datos
if (!token) {
    alert("No tienes permiso para ver esta página. Inicie sesión.");
    //Te devuelve a la página de inicio de sesión
    window.location.href = "formulario.html";
//En caso de tener el token, nos muestra los socios
} else {
    mostrarSocios();
}