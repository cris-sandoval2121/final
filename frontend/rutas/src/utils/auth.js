const baseUrl = 'http://localhost:3110'  ;
// const baseUrl = 'https://rutas.mooo.com/api'  ;

export const register = async (valores) => {
    const response = await fetch(`${baseUrl}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(valores),
    });

    const data = await response.json();

    if(!response.ok){
        throw new Error(data.message || 'Error al registrar');
    }

    return data;
}
export const login = async (valores) => {
    const response = await fetch(`${baseUrl}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(valores),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Ocurrió un error al iniciar sesión");
    }

    return data;
};