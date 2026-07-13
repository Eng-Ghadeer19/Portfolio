let resturant = document.getElementById("res");
resturant.onclick = function () {

        resturant.innerHTML = ("This is my Restaurnt Project");
}
let modern = document.getElementById("mod");
modern.onclick = function () {

        modern.innerHTML = ("This is my Modern-Login Project");
}
let pepci = document.getElementById("pep");
pepci.onclick = function () {

        pepci.innerHTML = ("This is my Pepci landing page Project");
}
let TeachNest = document.getElementById("Teach");
TeachNest.onclick = function () {

        TeachNest.innerHTML = ("This is my TeachNest Project");
}
let university = document.getElementById("uni");
university.onclick = function () {

        university.innerHTML = ("This is my Yniversity Project");
}
let portfilo = document.getElementById("port");
portfilo.onclick = function () {
        portfilo.innerHTML = ("This is my Portfilo Project");
}
let secret = document.getElementById("secret");
secret.onclick = function () {
        secret.innerHTML = ("Thanks for visiting my portfolio");
}



let input = document.getElementById("input"),
// message = document.getElementById("message");

 function input() {
        "use strict";
        if (input.value == "JavaScript") {
                input.innerHTML = "Correct";
        } else {

                input.innerHTML = "Try again";
        }
}

let num = Math.random() * 80;
console.log(num);
