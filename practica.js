// Verificar si un número es múltiplo de 3
function multiplo3 () {
    let numero =  prompt("Ingrese un Numero ")
    if(numero % 3 === 0 ) {
        alert(numero + " es multiplo de 3")
    } else{
        alert(numero + " no es multiplo de 3")
    }
}
//multiplo3()

// Clasificar una calificación
function calificación () {
    let nota = prompt("Ingrese su calificación")
    if (nota >= 7){
        alert ("🎉 Felicidades esta aprobado 🎉")
    } else {
        alert("😔 Mas suerte a la proxima 😔")
    }
}
//calificación()

// Determinar si un año es bisiesto 
function esBisisesto(){
    let fecha = parseInt(prompt("Ingrese un año"))
    if(isNaN(fecha)){
        alert("Ingrese un año valido")
        return
    }
    if((fecha % 4 === 0 && fecha % 100 !== 0) || fecha % 400 === 0){
        alert(fecha + " Es Bisiesto")
    } else {
        alert(fecha + " No es Bisiesto")
    }
}
esBisisesto()