
// Buscamos las id

const input = document.getElementById("uno");
const cajaResultado = document.getElementById("resultado");
  


function calcularprimos(){
// 1. Obtener número input y lo paso a entero
    let nuInput = parseInt(input.value);

// Validación:Si no se ha introducido nada, hay que avisar

if (isNaN(nuInput)) {
        cajaResultado.innerHTML = "Por favor, introduce un número válido.";
        return;
    }

// 2. Preparamos el "interruptor" (true = es primo) y la variable para el divisor
    let esPrimo = true;       
    let primerDivisor = 0;


  // 3. CAMBIO A WHILE: Creamos la variable que contará antes del bucle
    let i = 2;


    // El bucle se ejecutará MIENTRAS la 'i' sea menor que el número introducido
    while (i < nuInput) {


// 4. Usamos el MÓDULO. Si el resto es 0, la división es exacta
        if (nuInput % i === 0) {
            esPrimo = false;      // ¡Encontrado! Apagamos el interruptor: ya NO es primo
            primerDivisor = i;    // Guardamos con qué número se ha podido dividir
            break;                // Rompemos el bucle inmediatamente, no hace falta seguir
        }

        // ¡SÚPER IMPORTANTE! Sumamos 1 a la 'i' antes de terminar la vuelta
        i++;

    } 

// 5. Miramos cómo ha quedado el interruptor y pintamos el mensaje en pantalla
    if (esPrimo) {
        cajaResultado.innerHTML = `El número ${nuInput} es primo. No tiene divisores.`;
    } else {
        cajaResultado.innerHTML = `El número ${nuInput} no es primo. Es divisible por ${primerDivisor}.`;
    }


  }    




  

   





