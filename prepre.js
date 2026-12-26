// const publicaciones = [
//   { id: 1, titulo: "Viaje a México", likes: 20 },
//   { id: 2, titulo: "Fotografía", likes: 45 },
//   { id: 3, titulo: "Viaje a Japón", likes: 10 }
// ];

// const guardados = [
//   { usuario: 5, publicacion: 1 },
//   { usuario: 5, publicacion: 2 },
//   { usuario: 5, publicacion: 2 },
//   { usuario: 5, publicacion: 99 },
//   { usuario: 8, publicacion: 3 }
// ];

// // Crea una función llamada obtenerGuardados que reciba los dos arreglos y el ID del usuario.

// // Requisitos:
// // 1. Devolver únicamente las publicaciones guardadas por el usuario indicado.
// // 2. Eliminar duplicados.
// // 3. Ignorar publicaciones inexistentes.
// // 4. Ordenar de mayor a menor cantidad de likes.
// // 5. No modificar los arreglos originales.

// export const obtenerGuardados = (publicaciones, guardados, usuarioId) => {
//     const idsGuardados = new Set(
//         guardados
//             .filter(guardado => guardado.usuario === usuarioId)
//             .map(guardado => guardado.publicacion)
//     );

//     return publicaciones
//         .filter(publicacion => idsGuardados.has(publicacion.id))
//         .sort((a, b) => b.likes - a.likes);
// };

// const usuarios = [
//     { id: 1, nombre: "Carlos", edad: 25, activo: true },
//     { id: 2, nombre: "Ana", edad: 17, activo: true },
//     { id: 3, nombre: "Pedro", edad: 30, activo: false },
//     { id: 4, nombre: "Maria", edad: 22, activo: true },
//     { id: 5, nombre: "Luis", edad: 19, activo: false }
// ];

// Requisitos:
// - Obtener únicamente usuarios activos.
// - Obtener únicamente usuarios cuya edad sea igual o superior a la edad mínima.
// // - Retornar el resultado.

// function obtener2(usuarios, edad){
//     const result = usuarios.filter((user)=> user.activo === true && user.edad >= edad)
//     return result
// }

// console.log(obtener2(usuarios, 20));
// ////////////////////////////////////////////////////////////////////////////////////////
// const productos = [ { id: 5, nombre: "Audífonos", precio: 90, stock: 8 },

//     { id: 1, nombre: "Laptop", precio: 800, stock: 5 },
//     { id: 2, nombre: "Mouse", precio: 25, stock: 10 },
//     { id: 3, nombre: "Monitor", precio: 200, stock: 0 },
//     { id: 4, nombre: "Teclado", precio: 60, stock: 3 },

// ];

// // Crea una función llamada obtenerProductos que reciba el arreglo de productos y un precio máximo.

// // Requisitos:
// // - Obtener únicamente productos con stock disponible.
// // - Obtener productos cuyo precio sea igual o inferior al precio máximo.
// // - Ordenarlos del más barato al más caro.
// // - Retornar el resultado sin modificar el arreglo original.

// function Obtener4(productos, maximo){
//     const encon = productos.filter((pro)=>
//     pro.precio <= maximo && pro.stock > 0);

//     return encon.sort((a, b)=> a.precio - b.precio);

// };

// // console.log(Obtener4(productos, 100));
// ///////////////////////////////////////////////////////////////////////
// const productos = [
//     { id: 1, nombre: "Laptop", precio: 800 },
//     { id: 2, nombre: "Mouse", precio: 25 },
//     { id: 3, nombre: "Monitor", precio: 200 },
//     { id: 4, nombre: "Teclado", precio: 60 }
// ];

// const compras = [
//     { usuario: 10, producto: 1 },
//     { usuario: 20, producto: 2 },
//     { usuario: 10, producto: 3 },
//     { usuario: 10, producto: 1 },
//     { usuario: 10, producto: 99 }
// ];

// function obtener6(productos, compras, id){
//     const usuario = productos.filter((pro)=>{
//         const existe = compras.some((con)=>pro.id === con.producto
//         && con.usuario === id);
//         return existe;
//     })

//     return usuario.sort((a,b)=> b.precio - a.precio)
// }

// console.log(obtener6(productos, compras, 10))

//////////////////////////////////////////
// const publicaciones = [
//     { id: 1, usuario: 10, titulo: "México", likes: 45 },
//     { id: 2, usuario: 20, titulo: "Japón", likes: 80 },
//     { id: 3, usuario: 30, titulo: "Nicaragua", likes: 25 },
//     { id: 4, usuario: 20, titulo: "España", likes: 60 },
//     { id: 5, usuario: 40, titulo: "Italia", likes: 95 },
//     { id: 6, usuario: 30, titulo: "Dinamarca", likes: 10 }
// ];

// const guardados = [
//     { usuario: 10, publicacion: 2 },
//     { usuario: 10, publicacion: 3 },
//     { usuario: 20, publicacion: 5 }
// ];

// function obtenerRecomendaciones(publicaciones, guardados, id) {
//     const obtener = publicaciones.filter((publi)=> {
//         const existe = guardados.some((guard)=>
//             guard.usuario === id && guard.publicacion === publi.id);

//         return !existe &&  publi.likes >= 20  && publi.usuario !== id
//     })

//     return obtener
// }

// console.log(obtenerRecomendaciones(publicaciones, guardados, 10))

///////////////////////////////////////////////
// const publicaciones = [
//     { id: 1, titulo: "México", likes: 25 },
//     { id: 2, titulo: "España", likes: 100 },
//     { id: 3, titulo: "Nicaragua", likes: 80 },
//     { id: 4, titulo: "Dinamarca", likes: 15 },
//     { id: 5, titulo: "Japón", likes: 50 }
// ];

// const guardados = [
//     { usuario: 10, publicacion: 1 },
//     { usuario: 20, publicacion: 2 },
//     { usuario: 10, publicacion: 3 },
//     { usuario: 10, publicacion: 1 },
//     { usuario: 10, publicacion: 5 },
//     { usuario: 20, publicacion: 3 },
//     { usuario: 10, publicacion: 99 }
// ];

/////////////////////////////////////////
// const usuarios = [
//     { id: 1, nombre: "Carlos", seguidores: 1200 },
//     { id: 2, nombre: "Maria", seguidores: 850 },
//     { id: 3, nombre: "Ana", seguidores: 320 },
//     { id: 4, nombre: "Pedro", seguidores: 950 },
//     { id: 5, nombre: "Lucia", seguidores: 1500 },
//     { id: 6, nombre: "Daniel", seguidores: 80 },
//     { id: 7, nombre: "Sofia", seguidores: 700 },
//     { id: 8, nombre: "Miguel", seguidores: 450 },
// ];

// const seguimientos = [
//     { usuario: 1, siguiendo: 2 },
//     { usuario: 1, siguiendo: 5 },
//     { usuario: 2, siguiendo: 4 },
//     { usuario: 3, siguiendo: 7 },
//     { usuario: 4, siguiendo: 1 },
//     { usuario: 1, siguiendo: 2 },
// ];

// function obtenerRecomendaciones(usuarios, seguimientos, usuarioId) {
//     const obtener = usuarios.filter((user) => {
//         const resultado = seguimientos.some((segui) => 
//             user.id === segui.siguiendo && segui.usuario === usuarioId );

//         return !resultado && user.id !== usuarioId && user.seguidores >= 100
   
//     }).sort((a,b)=> b.seguidores - a.seguidores).slice(0,3)

//     return obtener;
// }

// console.log(obtenerRecomendaciones(usuarios, seguimientos, 1));

///////////////////////////////////////////////////

const publicaciones = [
    { id: 1, usuario: 10, titulo: "México", likes: 90 },
    { id: 2, usuario: 10, titulo: "Nicaragua", likes: 40 },
    { id: 3, usuario: 20, titulo: "España", likes: 120 },
    { id: 4, usuario: 10, titulo: "Japón", likes: 65 },
    { id: 5, usuario: 10, titulo: "Italia", likes: 200 },
    { id: 6, usuario: 30, titulo: "Dinamarca", likes: 50 }
];

const guardados = [
    { usuario: 20, publicacion: 1 },
    { usuario: 30, publicacion: 1 },
    { usuario: 20, publicacion: 2 },
    { usuario: 30, publicacion: 2 },
    { usuario: 40, publicacion: 2 },
    { usuario: 50, publicacion: 3 },
    { usuario: 20, publicacion: 4 },
    { usuario: 20, publicacion: 4 },
    { usuario: 50, publicacion: 4 },
    { usuario: 10, publicacion: 5 },
    { usuario: 30, publicacion: 99 }
];

function obtenerEstadisticas(publicaciones, guardados, usuarioId) {
    const obtener = publicaciones.filter((publi)=>{
        const resultado = guardados.some((guard)=> 
            guard.usuario === usuarioId && guard.publicacion === publi.id )

        return !resultado && publi.usuario !== usuarioId
    }).sort((a,b)=> b.likes - a.likes).slice(0,2);

    const usuariosGuardados = guardados.filter((g)=>{
        const encontrados = publicaciones.some((p)=>
        g.publicacion === p.id && p.usuario === usuarioId);
        return encontrados && g.usuario !== usuarioId
    });

    const ejemplo = {
        usaurisso: usuarioId,
        recomendados: obtener.length,
        guardadaXUsuarios: usuariosGuardados.length,
    }

    return ejemplo

}

//usuario 10 obtuvo 9 guardados 

console.log(obtenerEstadisticas(publicaciones, guardados, 10));

// function obtenerGuardados(publicaciones, guardados, usuarioId) {
//     const obtener = publicaciones.filter((publi)=> {
//         const existe = guardados.some((guard)=>
//             publi.id === guard.publicacion && guard.usuario === usuarioId
//        )

//         return existe
//     }).sort((a , b ) => b.likes - a.likes)

//     return obtener

// }

// console.log(obtenerGuardados(publicaciones, guardados, 10));

// export const eliminarPublicacion = async (req, res) => {

//     const {id} = req.params;
//     const {usuario} = req.user.id;

//     if(!id){
//         return res.status(404).json({
//             mensaje: "no encontrado"
//         })
//     }

//      if(!usuario){
//         return res.status(403).json({
//             mensaje: "denegado"
//         })
//     }

//     try {
//         const resultado = await publicaciones.findOneAndDelete({

//             id: id,
//             usuario: req.user.id
//         });

//         if(!resultado){
//             return res.status(400).json({
//                 mensaje: 'elemento no eliminado'
//             });
//         }

//         res.status(200).json({
//             menssaje: "elem,ento eliminado",
//             data: resultado,
//         });
//     } catch (error) {
//         res.status(500).json({
//             error: error,
//         })

//     }

// };
