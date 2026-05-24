// CAPTURAR FORMULARIO
const formulario = document.querySelector(".formulario");


// EVENTO SUBMIT
formulario.addEventListener("submit", function(event){

    // Evita recargar la página
    event.preventDefault();


    // CAPTURAR DATOS

    let nombres = document.querySelectorAll('input[type="text"]')[0].value;
    let apellidos = document.querySelectorAll('input[type="text"]')[1].value;
    let correo = document.querySelector('input[type="email"]').value;
    let telefono = document.querySelector('input[type="tel"]').value;
    let llegada = document.querySelectorAll('input[type="date"]')[0].value;
    let salida = document.querySelectorAll('input[type="date"]')[1].value;
    let habitaciones = document.querySelectorAll('select')[0].value;
    let tipo = document.querySelectorAll('select')[1].value;
    let mensaje = document.querySelector("textarea").value;

    // VALIDAR CAMPOS VACIOS

    if(
        nombres == "" ||
        apellidos == "" ||
        correo == "" ||
        telefono == "" ||
        llegada == "" ||
        salida == ""
    ){
        alert("Complete todos los campos");
    }

    // VALIDAR NOMBRES

    // NO DEBE TENER NUMEROS
    else if(!isNaN(nombres)){
        alert("El nombre no puede contener números");
    }

    else if(!isNaN(apellidos)){
        alert("El apellido no puede contener números");
    }

    // VALIDAR TELEFONO

    // NO DEBE TENER LETRAS
    else if(isNaN(telefono)){

        alert("El teléfono no puede contener letras");

    }

    // VALIDAR FECHAS

    // SALIDA NO PUEDE SER MENOR O IGUAL A ENTRADA
    else if(salida <= llegada){
        alert("La fecha de salida debe ser mayor que la fecha de llegada");
    }

    // SI TODO ESTA BIEN

    else{
        console.log("===== RESERVA HOTEL =====");
        console.log("Nombres: " + nombres);
        console.log("Apellidos: " + apellidos);
        console.log("Correo: " + correo);
        console.log("Telefono: " + telefono);
        console.log("Fecha llegada: " + llegada);
        console.log("Fecha salida: " + salida);
        console.log("Habitaciones: " + habitaciones);
        console.log("Tipo habitación: " + tipo);
        console.log("Mensaje: " + mensaje);

        // MENSAJE FINAL
        alert(
            "Reserva realizada correctamente\n\n" +
            "Cliente: " + nombres + " " + apellidos + "\n" +
            "Habitación: " + tipo + "\n" +
            "Cantidad: " + habitaciones
        );
        // LIMPIAR FORMULARIO

        formulario.reset();
    }
});