let botonNo = document.getElementById("no");
let botonSi = document.getElementById("si");
let mensaje = document.getElementById("mensaje");

let tamaño = 16; // tamaño inicial del botón SI

// Cuando pasan el mouse sobre "NO"
botonNo.addEventListener("mouseover", function() {

    let x = Math.random() * 300; // posición horizontal
    let y = Math.random() * 300; // posición vertical

    botonNo.style.left = x + "px";
    botonNo.style.top = y + "px";

    // hacer más grande el botón SI
    tamaño += 5;
    botonSi.style.fontSize = tamaño + "px";
});

// Cuando hacen click en "SI"
botonSi.addEventListener("click", function() {
    mensaje.textContent = "Sabía que dirías que sí 😍💖";
    alert("💖 ¡SOMOS NOVIOS! 💖");
    document.body.innerHTML += "<h1>🎉💖🎉</h1>";

    document.body.style.backgroundColor = "#ffb3c6";
});