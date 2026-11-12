const apiBase = 'http://localhost:3110';

export const loginUser = async ({ email, password }) => {
  const response = await fetch(`${apiBase}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || data.mensaje || "No se pudo iniciar sesión.");
  }

  return data;
};

export const getPublicaciones = async () => {
  const response = await fetch(`${apiBase}/publicaciones`);

  if (!response.ok) {
    throw new Error(`Error: ${response.status}`);
  }

  return response.json();
};

export const createPublicacion = async (nuevoPost) => {
  const res = await fetch(`${apiBase}/publicaciones`, {
    method: "POST",
    headers: {
      "content-Type": "application/json",
    },
    body: JSON.stringify(nuevoPost),
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status}`);
  }

  return res.json();
};

export const delatePublicacion = async (id) => {
  const res = await fetch(`${apiBase}/publicaciones/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error(`Error: ${res.status}`);
  }

  return res.json();
};

export const updatePost = async (post, datos) => {
  const res = await fetch(`${apiBase}/publicaciones/${post._id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(datos),
  });

  if (!res.ok) {
    throw Error(`Error: ${res.status}`);
  }

  return res.json();
};

export const postGuardado = async (objeto) => {
  const data = await fetch(`${apiBase}/guardados`,{
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(objeto),
  })
  if(!data.ok){
    throw Error(`Error: ${data.status}`)
  }

  return data.json();
}

export const getGuardados = async () => {
  const res = await fetch(`${apiBase}/guardados`);

  if (!res.ok) {
    throw new Error(`Error al obtener guardados: ${res.status}`);
  }

  return res.json();
};

export const deleteGuardado = async (existeId) => {
  const res = await fetch(`${apiBase}/guardados/${existeId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error(`Error al eliminar guardado: ${res.status}`);
  }

  return res.json();
};



// GET: obtener los perfiles
export const getPerfil = async () => {
  const response = await fetch(`${apiBase}/perfil`);

  if (!response.ok) {
    throw new Error(`Error al obtener perfiles: ${response.status}`);
  }

  return response.json();
};

// POST: crear un perfil nuevo
export const postPerfil = async (datosPerfil) => {
  const response = await fetch(`${apiBase}/perfil`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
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
  const response = await fetch(`${apiBase}/perfil/${existente._id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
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
  const response = await fetch(`${apiBase}/galeria`);

  if (!response.ok) {
    throw new Error(response.status);
  }

  return response.json();
};


// post
export const postGaleria = async (imagen) => {
  const response = await fetch(`${apiBase}/galeria`, {
    method: "POST",
    headers: {
      "content-Type": "application/json",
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
  const response = await fetch(`${apiBase}/galeria/${photo}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(response.status);
  }

  return response.json();
}
