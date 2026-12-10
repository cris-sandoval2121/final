const obtenerToken = () => {
    return localStorage.getItem("dommy");
};

const apiBase = 'https://rutas.mooo.com/api';

export const getPublicaciones = async (pagina) => {

     const token = obtenerToken();

  const response = await fetch(`${apiBase}/publicaciones?pagina=${pagina}`,{
      headers: {
            Authorization: `Bearer ${token}`,
        },
  });

  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }

  return response.json();
};

export const createPublicacion = async (nuevoPost) => {
     const token = obtenerToken();

  const res = await fetch(`${apiBase}/publicaciones`, {
    method: "POST",
    headers: {
      "content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(nuevoPost),
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status}`);
  }

  return res.json();
};

export const delatePublicacion = async (id) => {
     const token = obtenerToken();

  const res = await fetch(`${apiBase}/publicaciones/${id}`, {
    method: "DELETE",
     headers: {
      Authorization: `bearer ${token}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status}`);
  }

  return res.json();
};

export const updatePost = async (post, datos) => {
     const token = obtenerToken();

  const res = await fetch(`${apiBase}/publicaciones/${post._id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `bearer ${token}`
    },
    body: JSON.stringify(datos),
  });

  if (!res.ok) {
    throw Error(`Error: ${res.status}`);
  }

  return res.json();
};

export const postGuardado = async (objeto) => {
     const token = obtenerToken();

  const data = await fetch(`${apiBase}/guardados`,{
    method: "POST",

    headers: {
      "Content-Type": "application/json",
        Authorization: `bearer ${token}`,

    },
    body: JSON.stringify(objeto),
  })
  if(!data.ok){
    throw Error(`Error: ${data.status}`)
  }

  return data.json();
}

export const getGuardados = async () => {
     const token = obtenerToken();

  const res = await fetch(`${apiBase}/guardados`,{
    headers: {
      Authorization: `bearer ${token}`,
    }
  });

  if (!res.ok) {
    throw new Error(`Error al obtener guardados: ${res.status}`);
  }

  return res.json();
};

export const deleteGuardado = async (existeId) => {
     const token = obtenerToken();

  const res = await fetch(`${apiBase}/guardados/${existeId}`, {
    method: "DELETE",
      headers: {
            Authorization: `Bearer ${token}`,
        },
  });

  if (!res.ok) {
    throw new Error(`Error al eliminar guardado: ${res.status}`);
  }

  return res.json();
};



// GET: obtener los perfiles
export const getPerfil = async () => {
     const token = obtenerToken();

  const response = await fetch(`${apiBase}/perfil`, {
      headers: {
            Authorization: `Bearer ${token}`,
        },
  });
  

  if (!response.ok) {
    throw new Error(`Error al obtener perfiles: ${response.status}`);
  }

  return response.json();
};

// POST: crear un perfil nuevo
export const postPerfil = async (datosPerfil) => {
     const token = obtenerToken();

  const response = await fetch(`${apiBase}/perfil`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
       Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(datosPerfil),
  });

  if (!response.ok) {
    throw new Error(`Error al crear perfil: ${response.status}`);
  }

  return response.json();
};

// PUT: actualizar un perfil existente por su ID
export const actualizarPerfil = async (existente, perfilDatos) => {
     const token = obtenerToken();

  const response = await fetch(`${apiBase}/perfil/${existente._id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
       Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(perfilDatos),
  });

  if (!response.ok) {
    throw new Error(`Error al actualizar perfil: ${response.status}`);
  }

  return response.json();
};

////////////////////galeria

// get?
export const getGaleria = async () => {
     const token = obtenerToken();

  const response = await fetch(`${apiBase}/galeria`,{
    headers: {
       Authorization: `Bearer ${token}`,
    }
  });

  if (!response.ok) {
    throw new Error(response.status);
  }

  return response.json();
};


// post
export const postGaleria = async (imagen) => {
     const token = obtenerToken();

  const response = await fetch(`${apiBase}/galeria`, {
    method: "POST",
    headers: {
      "content-Type": "application/json",
       Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(imagen),

  });

  if (!response.ok) {
    throw new Error(response.status);
  }

  return response.json();
};

// delete

export const deleteGaleria = async (photo) => {
     const token = obtenerToken();

  const response = await fetch(`${apiBase}/galeria/${photo}`, {
    method: "DELETE",
    headers:{
       Authorization: `Bearer ${token}`,
    }
  });

  if (!response.ok) {
    throw new Error(response.status);
  }

  return response.json();
}


////////////////////
// GET: obtener los perfiles
export const getActivos = async () => {
     const token = obtenerToken();

  const response = await fetch(`${apiBase}/getActivos`, {
      headers: {
            Authorization: `Bearer ${token}`,
        },
  });
  

  if (!response.ok) {
    throw new Error(`Error al obtener perfiles: ${response.status}`);
  }

  return response.json();
};
