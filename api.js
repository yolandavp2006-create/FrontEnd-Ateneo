export class API {

    //Método para iniciar sesión y obtener el token de admin
    async login(userData) {
        //Hacemos un POST con los datos introducidos por el usuario en la interfaz de inicio de sesión
        const response = await fetch('https://ateneoclase.onrender.com/api/gestion-fp/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        //Si el servidor responde con un error de credenciales, lo comunica por la consola
        if(!response.ok) {
            alert("Credenciales incorrectas.");
            return false;
        }

        //Convertimos a OL la respuesta (donde se encontrará el token)
        const data = await response.json();
        //Guardamos el token en el localStorage como "adminToken"
        localStorage.setItem('adminToken', data.token);
        console.log("Éxito.");
        return true;
    }

    //Método para obtener la lista de socios de la BBDD
    async getSocios() {
        const token = localStorage.getItem('adminToken');
        //Lo solicitamos al servidor
        const response = await fetch('https://ateneoclase.onrender.com/api/gestion-fp/socios', {
            //Aquí confirma que tenemos el token para poder ver los datos protegidos
            headers: { 'Authorization': `Bearer ${token}`}
        });
        //Si no devuelve la lista de socios, muestra un error en un alert
        if(!response.ok) {
            alert("No se han podido mostrar los socios.");
            return false;
        }
        //Convertimos el json con los socios en un OL
        const socios = await response.json();
        return socios;
    }

    //Método para aprobar a un socio
    async aprobarSocio(id) {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/${id}/aprobar`, {
            method: 'PATCH',
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({})
        });

        if (!response.ok) {
            //Convertimos la respuesta de error a formato JSON
            const errorData = await response.json();
            //Mostramos en el alert directamente el mensaje de error
            alert(errorData.message);
            return false;
        }
        
        console.log(await response.json());
        return true;
    }

    //Método para activar a un socio
    async activarSocio(id) {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/${id}/activar`, {
            method: 'PATCH',
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({})
        });

        if (!response.ok) {
            const errorData = await response.json();
            alert(errorData.message);
            return false;
        }
        console.log(await response.json());
        return true;
    }

    //Método para dar de baja
    async darBaja(id, motivo) {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/${id}/baja`, {
            method: 'PATCH',
            headers: { 'Authorization': `Bearer ${token}`, 
            'Content-Type': 'application/json' },
            body: JSON.stringify({
                motivo: motivo
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            alert(errorData.message);
            return false;
        }
        console.log(await response.json());
        return true;
    }

    //Método para editar los datos de un socio
    async editarSocio(id, nombre, apellido1, apellido2, nif, fecNac, lugNac, ciudad, domicilio, codPostal, tlf, email) {
        const token = localStorage.getItem('adminToken');
        
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/${id}`, {
            method: 'PATCH',
            headers: { 
                'Authorization': `Bearer ${token}`, 
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify({
                nombre: nombre,
                apellido1: apellido1,
                apellido2: apellido2,
                nif: nif,
                fecha_nacimiento: fecNac,
                lugar_nacimiento: lugNac,
                ciudad: ciudad,
                domicilio: domicilio,
                codigo_postal: codPostal,
                telefono: tlf,
                email: email
            }) 
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Detalle del ERROR 400:", errorData);
            alert(errorData.message || "Datos inválidos (Revisa la consola)");
            return false;
        }
        console.log("Socio editado con éxito:", await response.json());
        return true;
    }

    //Método para crear un socio
    async crearSocio(id, nombre, apellido1, apellido2, nif, fecNac, lugNac, ciudad, domicilio, codPostal, tlf, email) {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios`, {
            method: 'POST',
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre: nombre,
                apellido1: apellido1,
                apellido2: apellido2,
                nif: nif,
                fecha_nacimiento: fecNac,
                lugar_nacimiento: lugNac,
                ciudad: ciudad,
                domicilio: domicilio,
                codigo_postal: codPostal,
                telefono: tlf,
                email: email
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Detalle del ERROR 400:", errorData);
            alert(errorData.message || "Datos inválidos (Revisa la consola)");
            return false;
        }
        console.log("Socio creado con éxito:", await response.json());
        return true;
    }

    //Método para revertir el estado de un socio
    async revertir(id) {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/${id}/revert`, {
            method: 'PATCH',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Detalle del ERROR 400:", errorData);
            alert(errorData.message || "No se ha podido revertir");
            return false;
        }
        console.log("Cambio revertido con éxito.");
        return true;
    }

    //Método para eliminar un socio
    async eliminarSocio(id) {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/${id}`, {
            method: 'DELETE',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Detalle del ERROR 400:", errorData);
            alert(errorData.message || "No se ha podido eliminar");
            return false;
        }
        console.log("Usuario eliminado con éxito.");
        return true;
    }

    //Método para confirmar a un socio
    async confirmarSocio(id) {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/${id}/confirm`, {
            method: 'PATCH',
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Detalle del ERROR 400:", errorData);
            alert(errorData.message || "No se ha podido confirmar");
            return false;
        }
        console.log("Usuario confirmado con éxito.");
        return true;
    }

    //Método para reingresar a un socio
    async reingresoSocio(id) {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/reingreso`, {
            method: 'POST',
            headers: {  'Authorization': `Bearer ${token}`, 
                        'Content-Type': 'application/json'
                    },
            body: JSON.stringify({  socio_id: id   })
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Detalle del ERROR 400:", errorData);
            alert(errorData.message || "No se ha podido reingresar");
            return false;
    }
    console.log("Usuario reingresado con éxito.");
    return true;
    }

    //Método para generar la ficha de un socio
    async generarFicha(id) {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/${id}/pdf-ficha`, {
            headers: {   'Authorization': `Bearer ${token}`   }
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Detalle del ERROR 400:", errorData);
            alert(errorData.message || "No se ha podido generar la ficha.");
            return false;
        }
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        window.open(url, '_blank');
    }

    //Método para generar el carnet de un socio
    async generarCarnet(id) {
        const token = localStorage.getItem('adminToken');
        const response = await fetch(`https://ateneoclase.onrender.com/api/gestion-fp/socios/${id}/pdf-carne`, {
            headers: {   'Authorization': `Bearer ${token}`   }
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error("Detalle del ERROR 400:", errorData);
            alert(errorData.message || "No se ha podido generar el carnet.");
            return false;
        }
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        window.open(url, '_blank');
    }
}