   
   //1.Escriba un programa que solicite al usuario una cadena de texto (palabra o frase) utilizando la librería readline, el programa debe de contener una función que permita recibir la cadena ingresada y devuelva una cadena con todas sus letras ordenadas alfabéticamente. 
   
//    import readline from 'readline'
//      const rl= readline.createInterface({
//         input:process.stdin,
//         output:process.stdout

//      });

//      function ordenarLetras(cadena){
//         return cadena.split('').sort().join('');
//      }

//      rl.question("Ingrese una palabra o frase:",respuesta =>{
//      const resultado = ordenarLetras(respuesta);

//      console.log("La texto orginal es:",respuesta);
//      console.log("El texto modificado es:",resultado);

//      rl.close();
//       });


//2.Escriba un programa que solicite al usuario una cadena de texto, este programa debe de contener una función que reciba la cadena como parámetro y devuelva una nueva cadena donde la primera letra de cada palabra esté en mayúsculas. 



// import readline from 'readline'
// const rl = readline.createInterface({
//     input:process.stdin,
//     output:process.stdout

// });

// function letraMayuscula(cadena){
//     return cadena.split(' ')
//     .map(palabra => palabra[0].toUpperCase() + palabra.slice(1).toLowerCase())
//     .join(' ');
// }

// rl.question("Ingrese una frase o palabra:",respuesta =>{
//     const resultado = letraMayuscula(respuesta);

//     console.log("La frase original es:",respuesta);
//     console.log("La frase modificada es:",resultado);
    
//     rl.close();


// })

//3.  Cree un programa que solicite al usuario su salario base, el número de horas extras trabajadas y el valor de una hora de trabajo normal. Luego, calcule el salario total, considerando que cada hora extra se paga 1.5 del valor de la hora normal. Mostrar el resultado en la consola. 

 import readline from 'readline'
 const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout

 });

 function calcularSalar(salarioBase,horasExtras, valorNormal){
    const valorHoraExtra = valorNormal * 1.5;
    const pagoExtra = horasExtras * valorHoraExtra;
    const salarioTotal = salarioBase + pagoExtra;
    return salarioTotal;
    
 }

 rl.question("Ingrese su salario base:$",salarioBase=>{
    rl.question("Ingrese el numero de horas extras trabajadas:",horasExtras=>{
        rl.question("Ingrese el valor de una hora normal de trabajo:$",valorHora =>{

            const salarioB = parseFloat(salarioBase);
            const horasEx = parseFloat(horasExtras);
            const valorH = parseFloat(valorHora);

            const salarioFinal = calcularSalar(salarioB,horasEx,valorH);

            console.log("El salario base es:$",salarioB.toFixed(2));
            console.log("Las horas extras trabajadas son:",horasEx);
            console.log("El valor normal por hora es: $",valorH.toFixed(2));
            console.log("El pago por horas extras es de:$",(horasEx * valorH *1.5).toFixed(2));
            console.log("El salario final es de:$ ",salarioFinal.toFixed(2));

            rl.close();

        });

    });

 });
      
