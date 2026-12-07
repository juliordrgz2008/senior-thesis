const alertD = document.getElementById('alert');
const errorTitle = document.getElementById("errorTitle");
const errorText = document.getElementById("errorText");
const acceptButton = document.getElementById("acceptButton");
const API_URL = "https://script.google.com/macros/s/AKfycbwdCliVvO6v7ZUW8TYPtI0MPd9rkMxNUTu9VfV5WFeB_lLvzmbhgVHAXOJgTZs4cuE5YQ/exec";

const checkSession = JSON.parse(localStorage.getItem("session") || null);
const actualTime = Date.now();

function throttle(func, delay) {
    let isWaiting = false;

    return function (...args) {
        if (isWaiting) return;

        func.apply(this, args);
        isWaiting = true;

        setTimeout(() => {
            isWaiting = false;
        }, delay);
    };
}

const COMMITTEE_CONFIG = {
    0: { name: "Crisis", maxSpots: 2, allowPair: false },
    1: { name: "IPCC",   maxSpots: 3, allowPair: false },
    2: { name: "AGH",    maxSpots: Infinity, allowPair: true },
    3: { name: "ILO",    maxSpots: Infinity, allowPair: false },
    4: { name: "Legal",  maxSpots: Infinity, allowPair: false },
    5: { name: "UNICEF", maxSpots: 2, allowPair: true }
};

if (!checkSession || actualTime > checkSession.expiration) {
    errorText.innerText = "Su sesión ha expirado! Porfavor, inicie sesión nuevamente.";
    alertD.classList.remove("hidden");

    acceptButton.addEventListener("click", function () {
        window.location.href = "login.html";
    });
}

const gridCargos = document.getElementById("gridCargos");
const titleText = document.getElementById("titleText");
const accountDataTable = document.getElementById("accountDataTable");

const emailText = document.getElementById("emailText");
const facultyText = document.getElementById("facultyText");
const schoolText = document.getElementById("schoolText");
const delegationText = document.getElementById("delegationText");
const verifiedText = document.getElementById("verifiedText");
const typeText = document.getElementById('typeText');
const comiteButtonDiv = document.getElementById("comiteButtonDiv");
const noCupo = document.getElementById("noCupo");
const siCupo = document.getElementById("siCupo");
const delegateGridDiv = document.getElementById("delegateGridDiv");
const addNewDelegateButton = document.getElementById("addNewDelegateButton");
const addNewDelegateDiv = document.getElementById("addNewDelegateDiv");
const cargoCatalogOpenButton = document.getElementById("cargoCatalogOpenButton");
const gridCargosDiv = document.getElementById("gridCargosDiv");
const acceptButtonRole = document.getElementById("acceptButtonRole");
const newDelegateName = document.getElementById("newDelegateName");
const confirmNewDelegate = document.getElementById("confirmNewDelegate");
const noSelection = document.getElementById("noSelection");
const labelText = document.getElementById("labelText");
const chosenRoleText = document.getElementById("chosenRoleText");
const loadingDiv = document.getElementById("loadingDiv");
const delegateTotalText = document.getElementById("delegateTotal");
const mathDelegates = document.getElementById("mathDelegates");
const facultiesTotalText = document.getElementById("facultiesTotalText");
const observadoresTotalText = document.getElementById("observadoresTotalText");
const mathFaculties = document.getElementById("mathFaculties");
const mathObservadores = document.getElementById("mathObservadores");
const totalMatricula = document.getElementById("totalMatricula");
const editDelegateDiv = document.getElementById("editDelegateDiv");
const editCargoCatalogOpenButton = document.getElementById("editCargoCatalogOpenButton");
const editDelegateName = document.getElementById('editDelegateName');
const confirmEditDelegate = document.getElementById('confirmEditDelegate');
const removeDelegate = document.getElementById('removeDelegate');
const swapAlert = document.getElementById("swapAlert");
const swapText = document.getElementById("swapText");

// Elementos de pareja (Agregar y Editar)
const newPairContainer = document.getElementById("newPairContainer");
const newIsPairCheckbox = document.getElementById("newIsPairCheckbox");
const newDelegateName2Label = document.getElementById("newDelegateName2Label");
const newDelegateName2 = document.getElementById("newDelegateName2");

const editPairContainer = document.getElementById("editPairContainer");
const editIsPairCheckbox = document.getElementById("editIsPairCheckbox");
const editDelegateName2Label = document.getElementById("editDelegateName2Label");
const editDelegateName2 = document.getElementById("editDelegateName2");

const facultyFormDiv = document.getElementById("facultyFormDiv");
const facultyGrid = document.getElementById('facultyGrid');
const addFacultyButton = document.getElementById('addFacultyButton');
const facultyNameLabel = document.getElementById('facultyNameLabel');
const facultyName = document.getElementById('facultyName');
const facultyContactLabel = document.getElementById('facultyContactLabel');
const facultyContact = document.getElementById('facultyContact');
const facultySaveEdit = document.getElementById('facultySaveEdit');
const facultyDelete = document.getElementById('facultyDelete');

const observadorFormDiv = document.getElementById("observadorFormDiv");
const observadorGrid = document.getElementById('observadorGrid');
const addObservadorButton = document.getElementById('addObservadorButton');
const observadorNameLabel = document.getElementById('observadorNameLabel');
const observadorName = document.getElementById('observadorName');
const observadorSaveEdit = document.getElementById('observadorSaveEdit');
const observadorDelete = document.getElementById('observadorDelete');

const DELEGATE_COST = 8;
const FACULTY_COST = 8;
const OBSERVER_COST = 8;

let mode = 'add';
let facultyMode = 'add';
let observadorMode = 'add';
let borrar = false;
let swap = false;
let swapParam = [];
let hasChosenRank = false;

let chosenRole = "";
let chosenDelegate = "";
let chosenCom = "";

let editDelegate = {};
let editFaculty = {};
let editObservador = {};

// Listeners para los checkboxes de pareja
newIsPairCheckbox.addEventListener("change", () => {
    const isChecked = newIsPairCheckbox.checked;
    newDelegateName2Label.classList.toggle("totalHidden", !isChecked);
    newDelegateName2.classList.toggle("totalHidden", !isChecked);
    if (!isChecked) newDelegateName2.value = "";
    showNewDelegateDiv();
});

editIsPairCheckbox.addEventListener("change", () => {
    const isChecked = editIsPairCheckbox.checked;
    editDelegateName2Label.classList.toggle("totalHidden", !isChecked);
    editDelegateName2.classList.toggle("totalHidden", !isChecked);
    if (!isChecked) editDelegateName2.value = "";
});

newDelegateName.addEventListener("input", showNewDelegateDiv);
newDelegateName2.addEventListener("input", showNewDelegateDiv);

for (const child of comiteButtonDiv.children) {
    child.addEventListener("click", () => {
        const id = child.getAttribute("data-id");
        addNewDelegateDiv.classList.add("totalHidden");
        editDelegateDiv.classList.add("totalHidden");
        displayComite(id);
    });
}

removeDelegate.addEventListener('click', function () {
    accountNow.com[editDelegate.comId][editDelegate.index].name = '';
    borrar = true;
    updateSheet();
    updateFactura();
});

addFacultyButton.addEventListener('click', function () {
    facultyName.value = '';
    facultyContact.value = '';
    facultyMode = 'add';
    facultyFormDiv.classList.remove('totalHidden');
    facultyDelete.classList.add('totalHidden');
    updateFactura();
});

addObservadorButton.addEventListener('click', function () {
    observadorName.value = '';
    observadorMode = 'add';
    observadorFormDiv.classList.remove('totalHidden');
    observadorDelete.classList.add('totalHidden');
    updateFactura();
});

facultyDelete.addEventListener('click', async function () {
    loadingDiv.classList.remove("hidden");
    let index = editFaculty.index;
    const shownFaculties = Array.from(facultyGrid.children);
    shownFaculties.splice(0, 2);
    shownFaculties[((index) * 2)].remove();
    shownFaculties[((index) * 2) + 1].remove();
    accountNow.faculties.splice(index, 1);
    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
            action: "updateFaculties",
            token: checkSession.token,
            facultyList: accountNow.faculties
        }),
    });
    loadingDiv.classList.add("hidden");
    updateFactura();
});

observadorDelete.addEventListener('click', async function () {
    loadingDiv.classList.remove("hidden");
    let index = editObservador.index;
    const shownObservadores = Array.from(observadorGrid.children);
    shownObservadores.splice(0, 1);
    shownObservadores[index].remove();
    accountNow.observadores.splice(index, 1);
    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
            action: "updateObservadores",
            token: checkSession.token,
            observadorList: accountNow.observadores
        }),
    });
    loadingDiv.classList.add("hidden");
    updateFactura();
});

function displayComite(id) {
    chosenCom = id;
    noSelection.classList.add("totalHidden");
    delegateGridDiv.innerHTML = "";
    delegateGridDiv.id = "delegateGridDiv";
    delegateGridDiv.classList.add("gridCupos");

    const header1 = document.createElement("p");
    const header2 = document.createElement("p");
    header1.innerText = "Nombre";
    header2.innerText = "Posición";
    header1.classList.add("header");
    header2.classList.add("header");
    delegateGridDiv.appendChild(header1);
    delegateGridDiv.appendChild(header2);

    const activeDelegates = accountNow.com[id].filter(x => x.name !== "" && x.cargo !== "");
    const maxAllowed = COMMITTEE_CONFIG[id]?.maxSpots ?? Infinity;
    const allowPair = COMMITTEE_CONFIG[id]?.allowPair ?? false;

    if (activeDelegates.length >= maxAllowed) {
        addNewDelegateButton.classList.add("totalHidden");
    } else {
        addNewDelegateButton.classList.remove("totalHidden");
        addNewDelegateButton.classList.remove("unavailable");
    }

    if (activeDelegates.length > 0) {
        noCupo.classList.add("totalHidden");
        siCupo.classList.remove("totalHidden");

        accountNow.com[id].forEach((x, index) => {
            if (x.name === "" || x.cargo === "") return;

            const name = document.createElement("p");
            const rank = document.createElement("p");
            name.classList.add('highlightName');
            name.innerText = x.name;
            rank.innerText = x.cargo;

            name.addEventListener('click', () => {
                mode = 'edit';
                editDelegate = {
                    name: x.name,
                    cargo: x.cargo,
                    comId: id,
                    index: index
                };

                // Configurar formulario de edición para pareja o individual
                editPairContainer.classList.toggle("totalHidden", !allowPair);
                if (allowPair && x.name.includes(" / ")) {
                    const [n1, n2] = x.name.split(" / ");
                    editDelegateName.value = n1 || "";
                    editDelegateName2.value = n2 || "";
                    editIsPairCheckbox.checked = true;
                    editDelegateName2Label.classList.remove("totalHidden");
                    editDelegateName2.classList.remove("totalHidden");
                } else {
                    editDelegateName.value = x.name;
                    editDelegateName2.value = "";
                    editIsPairCheckbox.checked = false;
                    editDelegateName2Label.classList.add("totalHidden");
                    editDelegateName2.classList.add("totalHidden");
                }

                addNewDelegateDiv.classList.add("totalHidden");
                editDelegateDiv.classList.remove("totalHidden");
            });

            delegateGridDiv.appendChild(name);
            delegateGridDiv.appendChild(rank);
        });
    } else {
        siCupo.classList.add("totalHidden");
        noCupo.classList.remove("totalHidden");
    }
}

function showNewDelegateDiv() {
    editDelegateDiv.classList.add("totalHidden");
    addNewDelegateDiv.classList.remove("totalHidden");
    confirmNewDelegate.classList.add('unavailable');

    const allowPair = COMMITTEE_CONFIG[chosenCom]?.allowPair ?? false;
    newPairContainer.classList.toggle("totalHidden", !allowPair);

    const firstValid = newDelegateName.value.trim() !== '';
    const secondValid = !allowPair || !newIsPairCheckbox.checked || newDelegateName2.value.trim() !== '';

    if (firstValid && secondValid && chosenRole !== '') {
        confirmNewDelegate.classList.remove('unavailable');
    }
}

addNewDelegateButton.addEventListener('click', () => {
    const activeDelegates = accountNow.com[chosenCom].filter(x => x.name !== "" && x.cargo !== "");
    const maxAllowed = COMMITTEE_CONFIG[chosenCom]?.maxSpots ?? Infinity;

    if (activeDelegates.length >= maxAllowed) {
        errorTitle.innerText = "Límite alcanzado";
        errorText.innerText = `Solo puedes registrar un máximo de ${maxAllowed} cupos en ${COMMITTEE_CONFIG[chosenCom].name}.`;
        alertD.classList.remove("hidden");
        acceptButton.onclick = () => alertD.classList.add("hidden");
        return;
    }

    mode = 'add';
    chosenRole = '';
    hasChosenRank = false;
    chosenRoleText.innerText = 'Cargo seleccionado: Ninguno';
    newDelegateName.value = '';
    newDelegateName2.value = '';
    newIsPairCheckbox.checked = false;
    newDelegateName2Label.classList.add("totalHidden");
    newDelegateName2.classList.add("totalHidden");
    showNewDelegateDiv();
});

function swapDelegates(name1, rank1, name2, rank2) {
    let swappedList = [];
    let tempRank = rank1;
    rank1 = rank2;
    rank2 = tempRank;
    swappedList.push(name1, rank1, name2, rank2);
    return swappedList;
}

function getCombinedDelegateName(currentMode) {
    const allowPair = COMMITTEE_CONFIG[chosenCom]?.allowPair ?? false;
    if (currentMode === 'add') {
        const n1 = newDelegateName.value.trim();
        const n2 = newDelegateName2.value.trim();
        return (allowPair && newIsPairCheckbox.checked) ? `${n1} / ${n2}` : n1;
    } else {
        const n1 = editDelegateName.value.trim();
        const n2 = editDelegateName2.value.trim();
        return (allowPair && editIsPairCheckbox.checked) ? `${n1} / ${n2}` : n1;
    }
}

async function catalogFunction() {
    const allowPair = COMMITTEE_CONFIG[chosenCom]?.allowPair ?? false;
    const isAddValid = mode === 'add' && newDelegateName.value.trim() !== "" && (!allowPair || !newIsPairCheckbox.checked || newDelegateName2.value.trim() !== "");
    const isEditValid = mode === 'edit' && editDelegateName.value.trim() !== "" && (!allowPair || !editIsPairCheckbox.checked || editDelegateName2.value.trim() !== "");

    if (isAddValid || isEditValid) {
        gridCargos.innerHTML = '';
        loadingDiv.classList.remove("hidden");
        const postResponse = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                action: "getRanks",
                sheetId: chosenCom,
                token: checkSession.token
            }),
        });
        loadingDiv.classList.add("hidden");
        const data = await postResponse.json();

        for (let x of data.sheets) {
            let rank = x.rank;
            let owner = x.owner;
            let available = x.available;

            const div = document.createElement('div');
            const p = document.createElement('p');
            p.innerText = rank;
            div.appendChild(p);
            gridCargos.appendChild(div);

            if (!available && !owner) {
                div.classList.add("owned");
            } else if (!available && owner) {
                div.classList.add("yours");
            }

            if (mode == 'edit') {
                if (!available && owner) {
                    div.classList.remove('yours');
                    div.classList.add('eligible');
                    let oldRank = editDelegate.cargo;
                    let newRank = rank;
                    if (oldRank == newRank) {
                        p.innerText = `${rank}\n(Es el mismo cupo del delegado)`;
                        p.classList.add('italics');
                        div.classList.remove('eligible');
                        div.classList.add('unchoosable');
                    }
                }
                div.addEventListener("click", () => {
                    const divRank = div.children[0];
                    if (!available && !owner) return;
                    if (divRank.innerText.includes('(Es el mismo cupo del delegado)')) return;

                    if (!available && owner) {
                        let oldRank = editDelegate.cargo;
                        let oldName = editDelegate.name;
                        let newRank = p.innerText;
                        let newName = "";
                        for (let people of accountNow.com[chosenCom]) {
                            if (p.innerText == people.cargo) {
                                newName = people.name;
                            }
                        }
                        swapText.innerText = `Este cargo ya lo tiene "${newName}". ¿Desea que "${newName}" tenga el cargo "${oldRank}" y que "${oldName}" tenga el cargo "${newRank}"?`;
                        swapAlert.classList.remove('hidden');
                        const optionArray = Array.from(document.querySelectorAll('.optionButton'));
                        for (let option of optionArray) {
                            let dataId = option.value;
                            option.onclick = () => {
                                swapAlert.classList.add('hidden');
                                if (dataId === "true") {
                                    swap = true;
                                    swapParam = [oldName, oldRank, newName, newRank];
                                }
                            };
                        }
                    } else if (!owner && available) {
                        const cargo = div.innerText;
                        hasChosenRank = true;
                        chosenRole = cargo;
                        chosenRoleText.innerText = `Cargo seleccionado: ${cargo}`;
                    }
                });
            } else {
                div.addEventListener("click", () => {
                    if (!owner && available) {
                        const cargo = div.innerText;
                        hasChosenRank = true;
                        chosenRole = cargo;
                        chosenRoleText.innerText = `Cargo seleccionado: ${cargo}`;
                    }
                });
            }
        }
        gridCargosDiv.classList.remove("hidden");
        chosenDelegate = getCombinedDelegateName(mode);
        labelText.innerText = `Escoja un cargo para ${chosenDelegate}`;
    } else {
        alertD.classList.remove("hidden");
        errorText.innerText = "Debes introducir todos los nombres de los delegados primero!";
        acceptButton.onclick = function () {
            alertD.classList.add("hidden");
        };
    }
}

const throttledCatalogFunction = throttle(catalogFunction, 4000);

editCargoCatalogOpenButton.addEventListener('click', throttledCatalogFunction);
cargoCatalogOpenButton.addEventListener('click', throttledCatalogFunction);

acceptButtonRole.addEventListener('click', () => {
    gridCargosDiv.classList.add("hidden");
    if (mode === 'add') {
        showNewDelegateDiv();
    }
});

async function updateSheet() {
    let comInt = parseInt(chosenCom);
    if (swap) {
        let [n1, r1, n2, r2] = swapParam;
        let [name1, rank1, name2, rank2] = swapDelegates(n1, r1, n2, r2);

        let newDelegate1 = { name: name1, cargo: rank1 };
        let newDelegate2 = { name: name2, cargo: rank2 };

        let index1 = accountNow.com[comInt].findIndex(item => item.name.includes(name1));
        accountNow.com[chosenCom][index1].name = "";
        accountNow.com[chosenCom].push(newDelegate1);

        let index2 = accountNow.com[comInt].findIndex(item => item.name.includes(name2));
        accountNow.com[chosenCom][index2].name = "";
        accountNow.com[chosenCom].push(newDelegate2);

        editDelegateDiv.classList.add('totalHidden');
        displayComite(chosenCom);
        loadingDiv.classList.remove("hidden");

        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                action: "updateSheet",
                sheet: {
                    sheetId: chosenCom,
                    newSheet: accountNow.com[chosenCom],
                    token: checkSession.token
                }
            }),
        });
        loadingDiv.classList.add("hidden");
        swap = false;
        swapParam = [];
    } else {
        if (!borrar) {
            const combinedName = getCombinedDelegateName(mode);
            const newDelegate = {
                name: combinedName,
                cargo: chosenRole,
            };

            let index = editDelegate.index;
            if (mode == 'edit') {
                if (!hasChosenRank) {
                    newDelegate.cargo = editDelegate.cargo;
                }
                accountNow.com[chosenCom][index].name = "";
                accountNow.com[chosenCom].push(newDelegate);
                hasChosenRank = false;
            } else {
                accountNow.com[chosenCom].push(newDelegate);
            }
        }
        addNewDelegateDiv.classList.add("totalHidden");
        editDelegateDiv.classList.add('totalHidden');
        displayComite(chosenCom);
        loadingDiv.classList.remove("hidden");

        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                action: "updateSheet",
                sheet: {
                    sheetId: chosenCom,
                    newSheet: accountNow.com[chosenCom],
                    token: checkSession.token
                }
            }),
        });
        loadingDiv.classList.add("hidden");
        borrar = false;
    }
}

confirmEditDelegate.addEventListener('click', async () => {
    const allowPair = COMMITTEE_CONFIG[chosenCom]?.allowPair ?? false;
    if (editDelegateName.value.trim() === "" || (allowPair && editIsPairCheckbox.checked && editDelegateName2.value.trim() === "")) {
        alertD.classList.remove("hidden");
        errorText.innerText = "Por favor completa el nombre del delegado.";
        acceptButton.onclick = () => alertD.classList.add("hidden");
        return;
    }
    await updateSheet();
    updateFactura();
});

confirmNewDelegate.addEventListener('click', async () => {
    if (confirmNewDelegate.classList.contains('unavailable')) return;
    await updateSheet();
    updateFactura();
});

const dropDownButtonList = document.querySelectorAll('.dropdownButton');

for (let img of dropDownButtonList) {
    img.addEventListener('click', () => {
        img.classList.toggle('clicked');
        if (img.closest('.facturaSubGrid')) {
            const div = img.closest('.facturaSubGrid');
            const next = div.nextElementSibling;
            if (next.classList.contains('facturaDelegateList')) {
                next.classList.toggle('totalHidden');
            }
        } else if (img.closest('.facturaGrid')) {
            const div = img.closest('.facturaGrid');
            const next = div.nextElementSibling;
            if (next.classList.contains('facturaDelegates')) {
                next.classList.toggle('totalHidden');
            }
        }
    });
}

const accountNow = {};

facultySaveEdit.addEventListener('click', async function () {
    let index = editFaculty.index;
    let faculty = {
        name: editFaculty.name,
        contact: editFaculty.contact
    };
    editFaculty = {};
    if (facultyName.value == "" || facultyContact.value == "" || facultyContact.value.length < 12) {
        return 0;
    } else {
        loadingDiv.classList.remove("hidden");
        faculty.name = facultyName.value;
        faculty.contact = facultyContact.value;
        if (facultyMode == 'edit') {
            const shownFaculties = Array.from(facultyGrid.children);
            shownFaculties.splice(0, 2);
            shownFaculties[((index) * 2)].remove();
            shownFaculties[((index) * 2) + 1].remove();
            accountNow.faculties.splice(index, 1);
        }
        accountNow.faculties.push(faculty);
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                action: "updateFaculties",
                token: checkSession.token,
                facultyList: accountNow.faculties
            }),
        });
        const name = document.createElement('div');
        const contact = document.createElement('div');
        name.classList.add('clickable');
        name.innerText = faculty.name;
        contact.innerText = faculty.contact;
        facultyGrid.appendChild(name);
        facultyGrid.appendChild(contact);
        name.addEventListener('click', function () {
            editFaculty = {
                name: faculty.name,
                contact: faculty.contact,
                index: index
            };
            facultyName.value = editFaculty.name;
            facultyContact.value = editFaculty.contact;
            facultyDelete.classList.remove('totalHidden');
            facultyFormDiv.classList.remove('totalHidden');
            facultyMode = 'edit';
        });
        loadingDiv.classList.add("hidden");
    }
    updateFactura();
});

observadorSaveEdit.addEventListener('click', async function () {
    let index = editObservador.index;
    let observador = {
        name: editObservador.name
    };
    editObservador = {};
    if (observadorName.value == "") {
        return 0;
    } else {
        loadingDiv.classList.remove("hidden");
        observador.name = observadorName.value;
        if (observadorMode == 'edit') {
            const shownObservadores = Array.from(observadorGrid.children);
            shownObservadores.splice(0, 1);
            shownObservadores[index].remove();
            accountNow.observadores.splice(index, 1);
        }
        accountNow.observadores.push(observador.name);
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                action: "updateObservadores",
                token: checkSession.token,
                observadorList: accountNow.observadores
            }),
        });
        const name = document.createElement('div');
        name.classList.add('clickable');
        name.innerText = observador.name;
        observadorGrid.appendChild(name);
        name.addEventListener('click', function () {
            editObservador = {
                name: observador.name,
                index: index
            };
            observadorName.value = editObservador.name;
            observadorDelete.classList.remove('totalHidden');
            observadorFormDiv.classList.remove('totalHidden');
            observadorMode = 'edit';
        });
        loadingDiv.classList.add("hidden");
    }
    updateFactura();
});

document.addEventListener('DOMContentLoaded', async function () {
    loadingDiv.classList.remove("hidden");
    const postResponse = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
            action: "getAccount",
            emailToken: checkSession.token
        }),
    });
    loadingDiv.classList.add("hidden");
    const data = await postResponse.json();
    const account = data.account;

    titleText.innerText = `Hola ${account.name}!`;
    emailText.innerText = account.email;
    facultyText.innerText = account.name;
    schoolText.innerText = account.school;
    delegationText.innerText = account.delegation;
    verifiedText.innerText = account.verified ? "Si" : "No";
    typeText.innerText = account.type == 'Delegación' ? "Delegación" : "Independiente";

    accountNow.account = data.account;
    accountNow.com = data.com;
    accountNow.observadores = data.observadores;
    accountNow.faculties = data.faculties;

    for (let [index, observador] of accountNow.observadores.entries()) {
        const name = document.createElement('div');
        name.classList.add('clickable');
        name.innerText = observador;
        observadorGrid.appendChild(name);
        name.addEventListener('click', function () {
            editObservador = {
                name: observador,
                index: index
            };
            observadorName.value = editObservador.name;
            observadorDelete.classList.remove('totalHidden');
            observadorFormDiv.classList.remove('totalHidden');
            observadorMode = 'edit';
        });
    }

    for (let [index, faculty] of accountNow.faculties.entries()) {
        const name = document.createElement('div');
        const contact = document.createElement('div');
        name.classList.add('clickable');
        name.innerText = faculty.name;
        contact.innerText = faculty.contact;
        facultyGrid.appendChild(name);
        facultyGrid.appendChild(contact);
        name.addEventListener('click', function () {
            editFaculty = {
                name: faculty.name,
                contact: faculty.contact,
                index: index
            };
            facultyName.value = editFaculty.name;
            facultyContact.value = editFaculty.contact;
            facultyDelete.classList.remove('totalHidden');
            facultyFormDiv.classList.remove('totalHidden');
            facultyMode = 'edit';
        });
    }

    updateFactura();
});

function updateFactura() {
    if (!accountNow || !accountNow.com) {
        return;
    }

    const delegateFacturaDivs = Array.from(document.querySelectorAll('.facturaDelegateList'));
    
    const obsDiv = delegateFacturaDivs.pop();
    const facDiv = delegateFacturaDivs.pop();

    // 1. Procesar Observadores
    let obsQ = 0;
    if (obsDiv) {
        obsDiv.innerHTML = ``;
        for (let ob of (accountNow.observadores || [])) {
            const obName = typeof ob === 'object' && ob !== null ? ob.name : ob;
            if (!obName || String(obName).trim() === "") continue;

            obsQ++;
            const name = document.createElement('p');
            const space = document.createElement('p');
            const space2 = document.createElement('p');

            name.innerText = obName;

            obsDiv.appendChild(name);
            obsDiv.appendChild(space);
            obsDiv.appendChild(space2);
        }
    }

    // 2. Procesar Faculties
    let facQ = 0;
    if (facDiv) {
        facDiv.innerHTML = ``;
        for (let fa of (accountNow.faculties || [])) {
            if (!fa || !fa.name || String(fa.name).trim() === "") continue;

            facQ++;
            const name = document.createElement('p');
            const space = document.createElement('p');
            const space2 = document.createElement('p');

            name.innerText = fa.name;

            facDiv.appendChild(name);
            facDiv.appendChild(space);
            facDiv.appendChild(space2);
        }
    }

    observadoresTotalText.innerText = obsQ;
    facultiesTotalText.innerText = facQ;
    mathObservadores.innerText = `${obsQ} x $${OBSERVER_COST} = $${obsQ * OBSERVER_COST}`;
    mathFaculties.innerText = `${facQ} x $${FACULTY_COST} = $${facQ * FACULTY_COST}`;

    // 3. Procesar Delegados por Comité (cobrando x2 solo si va en pareja en AGH/UNICEF)
    let totalPeopleCount = 0;     // Cantidad total de personas físicas inscritas
    let billableSpotsCount = 0;   // Cantidad total de cupos facturables
    const counterList = Array.from(document.querySelectorAll('.delegateCounter'));

    for (let div of delegateFacturaDivs) {
        div.innerHTML = ``;
        let id = div.getAttribute('data-id');
        let committeeSpotsCount = 0;
        let committeeBillableCount = 0;
        const allowPair = COMMITTEE_CONFIG[id]?.allowPair ?? false;

        const validDelegates = (accountNow.com[id] || []).filter(entry =>
            entry &&
            entry.name && String(entry.name).trim() !== "" &&
            entry.cargo && String(entry.cargo).trim() !== ""
        );

        for (let entry of validDelegates) {
            const isPair = allowPair && entry.name.includes(" / ");
            const multiplier = isPair ? 2 : 1;

            const name = document.createElement('p');
            const space = document.createElement('p');
            const rank = document.createElement('p');

            name.innerText = entry.name;
            rank.innerText = isPair ? `${entry.cargo} (Pareja x2)` : entry.cargo;

            div.appendChild(name);
            div.appendChild(space);
            div.appendChild(rank);

            committeeSpotsCount++;
            committeeBillableCount += multiplier;
        }

        totalPeopleCount += committeeBillableCount;
        billableSpotsCount += committeeBillableCount;

        for (let counter of counterList) {
            if (counter.getAttribute('data-id') == id) {
                counter.innerText = committeeBillableCount !== committeeSpotsCount
                    ? `${committeeSpotsCount} cupos (${committeeBillableCount} delegados)`
                    : committeeSpotsCount;
            }
        }
    }

    // 4. Totales finales
    const totalCuposFacturables = Number(billableSpotsCount) + Number(facQ) + Number(obsQ);
    const costoDelegados = Number(billableSpotsCount) * Number(DELEGATE_COST);
    const costoFaculties = Number(facQ) * Number(FACULTY_COST);
    const costoObservadores = Number(obsQ) * Number(OBSERVER_COST);
    const costoTotal = costoDelegados + costoFaculties + costoObservadores;

    delegateTotalText.innerText = totalPeopleCount;
    mathDelegates.innerText = `${billableSpotsCount} x $${DELEGATE_COST} = $${costoDelegados}`;
    totalMatricula.innerText = `${totalCuposFacturables} x $${DELEGATE_COST} = $${costoTotal}`;
}