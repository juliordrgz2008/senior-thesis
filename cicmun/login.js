const email = document.getElementById("email");
const password = document.getElementById("password");
const submitButton = document.getElementById("submitButton");
const form = document.getElementById("form");
const API_URL = "https://script.google.com/macros/s/AKfycbwdCliVvO6v7ZUW8TYPtI0MPd9rkMxNUTu9VfV5WFeB_lLvzmbhgVHAXOJgTZs4cuE5YQ/exec";

const OFFLINE_KEY = 100000101001010;


function generateSimpleToken(email) {
    const cleanEmail = email.trim().toLowerCase();
    let hash = OFFLINE_KEY;

    for (let i = 0; i < cleanEmail.length; i++) {
        const charCode = cleanEmail.charCodeAt(i);
        // Mix the character code into the hash mathematically
        hash = ((hash << 5) + hash) + charCode;
        hash = hash & hash; // Force 32-bit integer
    }

    return Math.abs(hash).toString();
}

const tokenList = [];

document.addEventListener('DOMContentLoaded', async function (e) {
    const response = await fetch(API_URL);
    const data = await response.json();
    const cellData = data.cellData || [];
    console.log(tokenList);

    for (array of cellData) {
        for (value of array) {
            tokenList.push(value);
        }
    }
});

const acceptButton = document.getElementById("acceptButton");
const alertDiv = document.getElementById("alert");
const errorText = document.getElementById("errorText")
const errorTitle = document.getElementById("errorTitle")

function hideAlert() {
    alertDiv.classList.toggle("hidden");
}

acceptButton.addEventListener("click", hideAlert);


submitButton.addEventListener("click", async function (e) {
    e.preventDefault();
    console.log("Submit cliked.")
    let isEmail = false;
    let isError = false;
    for (child of form.children) {
        if (child.tagName == 'INPUT') {
            if (child.value == "") {
                errorTitle.innerText = "Error";
                errorText.innerText = "Missing information!";
                console.log("Missing information!")
                alertDiv.classList.remove("hidden");
                isError = true;
                return 0;
            }
        }
    }
    console.log("All information is in.")
    if (email.value != "") {
        for (char of email.value) {
            if (char == "@") {
                isEmail = true;
                console.log("Found @")
            }
        }
        console.log("There is a valid email.")
        console.log(isEmail);
        if (isEmail == false) {
            errorTitle.innerText = "Error";
            errorText.innerText = "Invalid mail.";
            console.log("Invalid mail.")
            alertDiv.classList.remove("hidden");
            isError = true;
            return 0;
        }
    }
    if (isError == false) {
        const token = parseInt(generateSimpleToken(email.value), 10);
        console.log(token);
        let isAccount = tokenList.includes(token);
        if (!isAccount) {
            errorTitle.innerText = "Error";
            errorText.innerText = "Este correo no esta registrado.";
            alertDiv.classList.remove("hidden");
            return;
        }
        try {
            const postResponse = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' }, // Bypasses preflight check
                body: JSON.stringify({
                    action: "validation",
                    emailToken: token,
                    password: password.value
                }),
            });
            console.log(token);
            console.log(password.value);
            const validation = await postResponse.json();
            console.log(validation)
            if (validation) {
                errorText.innerText = "Iniciado sesión exitosamente!.";
                errorTitle.innerText = "Exito!";
                alertDiv.classList.remove("hidden");
                const session = {
                    token: token,
                    creation: Date.now(),
                    expiration: Date.now() + 43200000
                }
                console.log(session);
                localStorage.setItem("session", JSON.stringify(session));
                acceptButton.removeEventListener("click", hideAlert);
                console.log(localStorage.getItem("session"));
                acceptButton.addEventListener("click", function () {
                    window.location.href = "dashboard.html";
                });
            }
            else {
                return 0;
            }
        } catch (error) {
            console.error("No se ha podido enviar el formulario.", error);
        }
    }
    else {
        return 0;
    }


});



