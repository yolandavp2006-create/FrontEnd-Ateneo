export class API {

    async login(userData) {
        const response = await fetch('https://ateneoclase.onrender.com/api/gestion-fp/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });

        if(!response.ok) {
            alert("Credenciales incorrectas.");
            return false;
        }

        //Convertimos a OL la respuesta
        const data = await response.json();
        //Guardamos el token en el localStorage
        localStorage.setItem('adminToken', data.token);
        console.log("Éxito.");
        return true;
    }

    async getSocios() {
        const token = localStorage.getItem('adminToken');
        const response = await fetch('https://ateneoclase.onrender.com/api/gestion-fp/socios', {
            headers: { 'Authorization': `Bearer ${token}`}
        });

        if(!response.ok) {
            alert("No se han podido mostrar los socios.");
            return false;
        }

        const socios = await response.json();
        return socios;
    }

}