const email = document.getElementById("email");
const facultyName = document.getElementById("facultyName");
const schoolName = document.getElementById("schoolName");
const delegationName = document.getElementById("delegationName");
const password = document.getElementById("password");
const verifyPassword = document.getElementById("verifyPassword");
const submitButton = document.getElementById("submitButton");
const accType = document.getElementById("accType");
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
    console.log(cellData);

    for (let array of cellData) {
        for (value of array) {
            tokenList.push(value);
        }
    }
});

const acceptButton = document.getElementById("acceptButton");
const alertDiv = document.getElementById("alert");
const errorText = document.getElementById("errorText")
const errorTitle = document.getElementById("errorTitle")

acceptButton.addEventListener("click", function () {
    alertDiv.classList.toggle("hidden");
});

var isError = false;

submitButton.addEventListener("click", async function (e) {
    e.preventDefault();
    console.log("Submit cliked.")
    let isEmail = false;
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
    console.log("All inputs filled")
    if (email.value != "") {
        for (char of email.value) {
            if (char == "@") {
                isEmail = true;
            }
        }
        if (isEmail == false) {
            errorTitle.innerText = "Error";
            errorText.innerText = "Invalid mail.";
            console.log("Invalid mail.")
            alertDiv.classList.remove("hidden");
            isError = true;
            return 0;
        }
    }
    else{
        console.log("Email is valid")
    }

    if (verifyPassword.value != password.value) {
        errorTitle.innerText = "Error";
        errorText.innerText = "Las contraseñas no coinciden.";
        console.log(verifyPassword.value + " and " + password.value + " are not the same.")
        console.log("Password mismatch!")
        alertDiv.classList.remove("hidden");
        isError = true;
    }
    else{
        console.log("Passwords are the same")
    }

    if (isError == false) {
        const token = generateSimpleToken(email.value);
        for (let x of tokenList) {
            if (token == x) {
                errorTitle.innerText = "Error";
                errorText.innerText = "Este correo ya esta registrado.";
                alertDiv.classList.remove("hidden");
                return 0;
            }
            else {
                console.log("Token: " + token + " is not equal to " + x);
            }
        }

        try {
            await fetch(API_URL, {
                method: 'POST',
                mode: "no-cors",
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    account: {
                        email: email.value,
                        facultyName: facultyName.value,
                        schoolName: schoolName.value,
                        delegationName: delegationName.value,
                        password: password.value,
                        type: accType.value == "del" ? "Delegación" : "Independiente"
                    }
                }),
            });
            errorText.innerText = "Se ha registrado exitosamente!.";
            errorTitle.innerText = "Exito!";
            alertDiv.classList.remove("hidden");
            tokenList.push(token);
            const date = Date.now()
            const session = {
                token: token,
                creation: date,
                expiration: date + 43200000
            }
            localStorage.setItem('session', JSON.stringify(session));
            console.log("Sent!");
        } catch (error) {
            console.error("No se ha podido enviar el formulario.", error);
        }
    }
    else {
        return 0;
    }


});



