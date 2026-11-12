const productos = [
  {
    _id: "p001",
    nombre: "Laptop Lenovo Legion 5",
    precio: 1299.99,
    color: "Negro",
    descripcion: "Laptop gaming con procesador Ryzen 7 y tarjeta gráfica RTX 4060.",
    peso: 2.4
  },
  {
    _id: "p002",
    nombre: "iPhone 16",
    precio: 899.99,
    color: "Azul",
    descripcion: "Smartphone con pantalla OLED, cámara avanzada y 128 GB de almacenamiento.",
    peso: 0.17
  },
  {
    _id: "p003",
    nombre: "Audífonos Sony WH-1000XM5",
    precio: 349.99,
    color: "Plata",
    descripcion: "Audífonos inalámbricos con cancelación de ruido y sonido de alta calidad.",
    peso: 0.25
  },
  {
    _id: "p004",
    nombre: "Monitor Samsung 27 pulgadas",
    precio: 279.99,
    color: "Blanco",
    descripcion: "Monitor 4K con panel IPS y frecuencia de actualización de 60 Hz.",
    peso: 4.5
  },
  {
    _id: "p005",
    nombre: "Teclado Logitech MX Keys",
    precio: 109.99,
    color: "Gris",
    descripcion: "Teclado inalámbrico ergonómico con teclas retroiluminadas.",
    peso: 0.81
  },
  {
    _id: "p006",
    nombre: "Mouse Logitech G Pro",
    precio: 79.99,
    color: "Blanco",
    descripcion: "Mouse gaming inalámbrico con sensor óptico de alta precisión.",
    peso: 0.06
  },
  {
    _id: "p007",
    nombre: "iPad Air",
    precio: 599.99,
    color: "Morado",
    descripcion: "Tablet con pantalla Liquid Retina y procesador Apple Silicon.",
    peso: 0.46
  },
  {
    _id: "p008",
    nombre: "Cámara Fujifilm X-T4",
    precio: 1499.99,
    color: "Negro",
    descripcion: "Cámara mirrorless con sensor APS-C y grabación de video 4K.",
    peso: 0.61
  }
];
function encontrar(a, para){
   const ver =  a.filter((a)=> a.nombre === para );

   if(!ver)return null;

   return {mensaje: 'este es el valor encontrado', ...ver, {vr: ver.descripcion}}

}

// encontrar(guardados, "abc")

console.log(encontrar(productos, "iPhone 16"));