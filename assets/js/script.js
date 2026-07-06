// EJERCICIO 1: seleccionamos la imagen por su id.
const imagenBorde = document.getElementById('imagen-borde');

// Cada clic alterna la clase que dibuja el borde rojo.
imagenBorde.addEventListener('click', function () {
  if (imagenBorde.classList.contains('con-borde')) {
    imagenBorde.classList.remove('con-borde');
  } else {
    imagenBorde.classList.add('con-borde');
  }
});

// EJERCICIO 2: seleccionamos los tres inputs, el botón y el párrafo de resultado.
const inputsStickers = document.querySelectorAll('.cantidad-sticker');
const botonVerificar = document.getElementById('verificar-stickers');
const resultadoStickers = document.getElementById('resultado-stickers');

botonVerificar.addEventListener('click', function () {
  let totalStickers = 0;

  // Recorremos los inputs. Number('') vale 0, por eso los campos vacíos no generan errores.
  inputsStickers.forEach(function (input) {
    totalStickers += Number(input.value) || 0;
  });

  if (totalStickers <= 10) {
    resultadoStickers.textContent = 'Llevas ' + totalStickers + ' stickers';
  } else {
    resultadoStickers.textContent = 'Llevas demasiados stickers';
  }
});

// EJERCICIO 3: agregamos las opciones del 1 al 9 a cada select.
const selectores = document.querySelectorAll('.selectores select');

selectores.forEach(function (selector) {
  for (let numero = 1; numero <= 9; numero++) {
    const opcion = document.createElement('option');
    opcion.value = numero;
    opcion.textContent = numero;
    selector.appendChild(opcion);
  }
});

const botonIngresar = document.getElementById('ingresar-password');
const resultadoPassword = document.getElementById('resultado-password');

botonIngresar.addEventListener('click', function () {
  // Unimos los tres valores para formar una combinación, por ejemplo: "911".
  const password = selectores[0].value + selectores[1].value + selectores[2].value;

  if (password === '911') {
    resultadoPassword.textContent = 'password 1 correcto';
  } else if (password === '714') {
    resultadoPassword.textContent = 'password 2 correcto';
  } else {
    resultadoPassword.textContent = 'password incorrecto';
  }
});
