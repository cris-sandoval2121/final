// Objetivo: Crear un nuevo array que contenga únicamente los números mayores que 10.


// Resultado esperado:
const numeros = [5, 12, 8, 20, 3, 15, 7];

const resultado1 = numeros.filter((numeorMayor)=> numeorMayor >= 10 );
console.log(resultado1);

// 2. Sumar todos los números
// Tienes este array:
const precios = [10, 25, 15, 30, 20];

const resultado2 = precios.reduce((acumulador, numeroActual)=> acumulador + numeroActual, 0)

console.log(...precios, {'resultado':resultado2});
/////////////////////////////////////////////

// 3. Encontrar un usuario
// Tienes este array de objetos:// Objetivo: Encontrar al usuario cuyo ID sea 3.?
const usuarios = [
  { id: 1, nombre: "Carlos", activo: true },
  { id: 2, nombre: "Ana", activo: false },
  { id: 3, nombre: "Pedro", activo: true },
  { id: 4, nombre: "Laura", activo: true }
];

const resultado3 = usuarios.find((usuario)=> usuario.id === 3);
console.log(resultado3);

// 4. Actualizar un objeto dentro de un array
// Tienes este array:
// Objetivo: Actualizar la publicación con ID 2 y aumentar sus likes a 6.
const publicaciones = [
  { id: 1, titulo: "Viaje a Japón", likes: 10 },
  { id: 2, titulo: "Viaje a México", likes: 5 },
  { id: 3, titulo: "Viaje a España", likes: 20 }
];

const resultado4 = publicaciones.map((publi)=>{
    if(publi.id === 2){
        return {...publi, likes: 6}
    }
    return publi
    
})

console.log(resultado4);
////////////////////////////////////
// 5. Combinar dos arrays y encontrar coincidencias
// Este ejercicio se parece mucho a lo que has trabajado con las 
// Objetivo: Crear un nuevo array que contenga únicamente las publicaciones que estén guardadas

// Tienes dos arrays:
const publicacionesDos = [
  { _id: "p1", titulo: "Japón" },
  { _id: "p2", titulo: "México" },
  { _id: "p3", titulo: "España" },
  { _id: "p4", titulo: "Italia" }
];

const guardados = [
  { _id: "g1", publicacionId: "p2" },
  { _id: "g2", publicacionId: "p4" }
];

const publi = publicacionesDos.filter((publi)=> {
    const guard = guardados.some((guard)=>
    guard.publicacionId === publi._id);

    return guard
});
console.log('resultadooo' , publi);

////////////////////////////////
// Te propongo tres desafíos nuevos.
// Desafío 1 — Intermedio
// Tienes este array:
// Objetivo: Crear un nuevo array con los usuarios que estén activos y tengan 18 años o más.

const usuariosDos = [
  { id: 1, nombre: "Carlos", edad: 24, activo: true },
  { id: 2, nombre: "Ana", edad: 17, activo: true },
  { id: 3, nombre: "Pedro", edad: 30, activo: false },
  { id: 4, nombre: "Laura", edad: 26, activo: true },
  { id: 5, nombre: "Luis", edad: 19, activo: true }
];

const resultado6 = usuariosDos.filter((usu)=> 
    usu.edad && usu.activo === true >= 18);

console.log(resultado6);

// /////////////////////////////////////////////
// Tienes estas publicaciones:
// Objetivo: Calcular el total de likes de todas las publicaciones.

const publicaciones3 = [
  { id: 1, likes: 10, comentarios: 5 },
  { id: 2, likes: 20, comentarios: 8 },
  { id: 3, likes: 5, comentarios: 2 },
  { id: 4, likes: 30, comentarios: 10 }
];

const resultado7 = publicaciones3.reduce((a, b )=> a + b.likes ,0);

console.log(resultado7)

////////////////////////
// Este es parecido a un problema real de backend y React.
// Objetivo: Crear un nuevo array donde cada publicación tenga una propiedad usuariosQueDieronLike que contenga la cantidad de usuarios que le dieron like.


// Tienes:
const publicaciones8 = [
  { _id: "p1", titulo: "Japón", likes: 10 },
  { _id: "p2", titulo: "México", likes: 20 },
  { _id: "p3", titulo: "España", likes: 5 }
];

const likes = [
  { _id: "l1", publicacionId: "p1", usuarioId: "u1" },
  { _id: "l2", publicacionId: "p1", usuarioId: "u2" },
  { _id: "l3", publicacionId: "p2", usuarioId: "u1" }
];

const resultad = publicaciones8.map((publi)=>{
    const likeado = likes.filter((lik)=> lik.publicacionId === publi._id)
    const ver =  likeado.reduce((a, b)=>a + 1, 0)
  
    return {...pcubli, usuariosquedieronlike: ver}
})


console.log(resultad);




