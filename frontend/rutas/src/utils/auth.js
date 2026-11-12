const baseUrl = 'http://localhost:3110';

export const register = async ({email, password, passwordrepeat}) => {
    const response = await fetch(`${baseUrl}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({email, password, passwordrepeat}),
    });

    if(!response.ok){
        throw new Error(error , 'erro al registra en el front');
    }

    return response.json();
}

export const login = async (valores) => {
    const response = await fetch(`${baseUrl}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(valores),
    });

    if(!response.ok){
        throw new Error(error , 'erro al login en el front');
    }

    return response.json();
}