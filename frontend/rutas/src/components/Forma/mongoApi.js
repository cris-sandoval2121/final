const apiBase = 'http://localhost:3110/perfil';

export const getPerfil= async()=>{
    const data = await fetch(apiBase);

    if(!data.ok){
        throw new Error(`error al obtener los perfiles`);
    }

    return data.json();
}

 export const subirPost = async(valores)=>{
    const data = await fetch(apiBase, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },

        body: JSON.stringify(valores)
    });

    if(!data.ok){
      throw new Error(`Error al guardar el perfil: ${data.status}`);
    }

    return data.json();
}

//post 
export const editarPutPerfil= async(perfilesForm, valores)=>{
     const data = await fetch(`${apiBase}/${perfilesForm._id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },

        body: JSON.stringify(valores)
    });

     if(!data.ok){
      throw new Error(`Error al guardar el perfil: ${data.status}`);
    }

    return data.json();

}