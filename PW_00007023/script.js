//botones
var btnColumnas = document.getElementById("btnColumnas");
var btnTitulo = document.getElementById("btnTitulo");
var btnColores = document.getElementById("btnColores");
var btnImagen = document.getElementById("btnImagen");

//elementos de la página
var contenedor = document.getElementById("contenedorCiudades");
var titulo = document.getElementById("titulo");
var zonaFooter = document.getElementById("zonaFooter");

//Cambiar columnas a filas y viceversa
btnColumnas.onclick = function() {
  if (contenedor.className === "columnas") {
    contenedor.className = "filas";
  } else {
    contenedor.className = "columnas";
  }
};

// Cambiar título
btnTitulo.onclick = function() {
  titulo.innerHTML = "HTML & CSS: Curso practico avanzado";
  document.title = "HTML & CSS: Curso practico avanzado";
};

// Cambiar colores
btnColores.onclick = function() {
  var ciudades = document.getElementsByClassName("ciudad");
  for (var i = 0; i < ciudades.length; i++) {
    ciudades[i].getElementsByTagName("h2")[0].style.color = "brown";
    ciudades[i].getElementsByTagName("p")[0].style.color = "white";
  }
};

// 4Agregar imagen al footer
btnImagen.onclick = function() {
  var imagen = document.createElement("img");
  imagen.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSelMi6xSq9vkJBV9vBL39dLOhDusexPogiAA&s";
  zonaFooter.appendChild(imagen);
};

