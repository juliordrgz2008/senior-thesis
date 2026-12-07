const committeesData = [
    {
        name: "Gabinete del Gobierno Japonés (JAPANGOV)",
        topic: "El resurgimiento de los Yakuza",
        modality: "Mixto - Individual",
        vps: "Lorenzo Matute, Adrian Caro, Santiago Albornoz",
        synopsis: "El grupo criminal organizado de la Yakuza fue una gran mafia japonesa que aterrorizaba las calles de Japón, dejando un legado desastroso y horroroso, que hasta el día de hoy atormenta a quienes vivieron o estuvieron cerca de experiencias relacionadas a la Yakuza. A día de hoy, el gran grupo que una vez fue ya no es tan inmenso y peligroso. Sin embargo, nos enfrentamos a una fuga repentina de nuevos integrantes fascinados por las atrocidades que una vez cometió la Yakuza. Este grupo del mal está regresando a lo que una vez fue, pero la cámara, que representa el gobierno japonés, no dejará que esto ocurra."
    },
    {
        name: "Grupo Intergubernamental de Expertos sobre el Cambio Climático (IPCC)",
        topic: "Regulación de la geoingeniería climática.",
        modality: "Mixto - Individual",
        vps: "Santiago Bermudez, Ivanna Hartung, Fabián Hurtado, Sofia Guanchez",
        synopsis: "La geoingeniería climática busca alterar el clima para frenar el calentamiento global, pero usarla sin control puede causar sequías y conflictos entre países. Este comité evaluará los riesgos geopolíticos y ecológicos de estas tecnologías. Los delegados deberán negociar un marco legal internacional que regule los experimentos climáticos y evite que una nación altere el planeta sin el consentimiento de los demás."
    },
    {
        name: "Asamblea General Histórica (AGH)",
        topic: "El Año de África: Comisión Política Especial y de Descolonización. Cuarta Comisión de la Asamblea General de las Naciones Unidas.",
        modality: "Mixto - Agencia",
        vps: "Matias Lozano, Boris Radulovic, Camila Cortez",
        synopsis: "El año 1960 marcó el colapso de una era de opresión. Conocido como el \"Año de África\", diecisiete naciones del continente africano rompieron finalmente las cadenas del yugo colonial europeo, encendiendo una chispa de libertad que retumbó en todo el planeta. Sin embargo, los viejos imperios en declive se niegan a soltar las riquezas de las tierras que explotaron por siglos, ocultándose tras maniobras diplomáticas, el neocolonialismo y el caos sangriento que amenazaría con devorar la región.\n\nEn esta sesión plenaria de la Asamblea General, el ambiente en las Naciones Unidas está al borde del colapso. Mientras las superpotencias de la Guerra Fría disputan cada centímetro de influencia y las potencias coloniales intentan frenar lo inevitable, un bloque decidido de nuevas naciones exige una sola cosa: libertad total, inmediata y sin condiciones. Esta comisión no solo debatirá el destino de continentes enteros, sino que enfrentará a imperios, dictaduras y diplomáticos en una batalla campal para redactar la histórica Resolución 1514 (XV) y enterrar el colonialismo para siempre... o permitir que los imperios sigan gobernando desde las sombras."
    },
    {
        name: "ILO (International Labour Organization)",
        topic: "The Regulation of \"Fast Fashion\" and Sweatshop Labor",
        modality: "Mixed - Couples",
        vps: "Erik Huang, Mohammed Sleiman, Mariana Dieguez",
        synopsis: "Who is responsible for the terrible working conditions, child labor, and massive pollution caused by making ultra-cheap clothes? (Establishing frameworks to regulate these practices and persecute those guilty of violating labor laws)"
    },
    {
        name: "UNGA Sixth Committee (Legal Committee)",
        topic: "The Regulation and Accountability of Private Military Companies (PMCs)",
        modality: "Mixed - Singles",
        vps: "Santiago Cepeda, Francesco Censore, Luis Guevara",
        synopsis: "When does a private corporation cross the line from providing security to becoming an illegal mercenary force, and who has the jurisdiction to prosecute them for war crimes?"
    },
    {
        name: "UNICEF (Fondo de las Naciones Unidas para la Infancia)",
        topic: "La Guerra Civil en Yemen: Hambruna, Cólera y el Bloqueo de Ayuda Humanitaria",
        modality: "Básica - Individual",
        vps: "Francisco Paz, Isabella Hernandez, Camila Cortez",
        synopsis: "En junio de 2018, Yemen fue calificado por las Naciones Unidas como el peor lugar del mundo para ser niño. Atrapados en el fuego cruzado entre la Coalición respaldada por Arabia Saudita y los rebeldes Hutíes, más de 11 millones de menores enfrentan la amenaza combinada de la hambruna extrema y la peor epidemia de cólera de la historia moderna. Con el sangriento ataque y bloqueo al puerto estratégico de Al-Hudayda, el paso de alimentos y suministros médicos vitales de UNICEF ha sido interrumpido bajo el pretexto de frenar el tráfico de armas. En medio de bombardeos incesantes contra escuelas y hospitales, y el alarmante reclutamiento forzado de niños soldado, este comité de UNICEF se convertirá en un campo de batalla diplomático de altísima tensión. Las delegaciones enfrentarán un dilema crucial de vida o muerte: romper el cerco militar y sancionar a las potencias responsables para salvar a una generación al borde del colapso, o permitir que la geopolítica internacional sepulte el futuro de millones de inocentes."
    }
];

const cards = document.querySelectorAll('.committeeCard');
const dotsContainer = document.getElementById('carouselDots');
const infoBox = document.querySelector('.committeeInfoBox');

const nameEl = document.getElementById('committeeName');
const topicEl = document.getElementById('committeeTopic');
const modalityEl = document.getElementById('committeeModality');
const vpsEl = document.getElementById('committeeVPs');
const synopsisEl = document.getElementById('committeeSynopsis');

let currentIndex = 0;

// Crear los 6 indicadores dinámicamente
cards.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    dot.onclick = () => {
        currentIndex = index;
        updateWheel();
    };
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function updateDetails(index) {
    const data = committeesData[index];
    
    // Pequeño efecto de desvanecimiento al cambiar de texto
    infoBox.style.opacity = '0';
    
    setTimeout(() => {
        nameEl.textContent = data.name;
        topicEl.textContent = data.topic;
        modalityEl.textContent = data.modality;
        vpsEl.textContent = data.vps;
        synopsisEl.innerHTML = data.synopsis.replace(/\n\n/g, '<br><br>');
        infoBox.style.opacity = '1';
    }, 180);
}

function updateWheel() {
    const total = cards.length;

    cards.forEach((card, index) => {
        card.classList.remove('active', 'prev', 'next');
        card.onclick = null;

        const prevIndex = (currentIndex - 1 + total) % total;
        const nextIndex = (currentIndex + 1) % total;

        if (index === currentIndex) {
            card.classList.add('active');
        } else if (index === prevIndex) {
            card.classList.add('prev');
            card.onclick = () => moveWheel(-1);
        } else if (index === nextIndex) {
            card.classList.add('next');
            card.onclick = () => moveWheel(1);
        }
    });

    dots.forEach((dot, index) => {
        dot.classList.toggle('activeDot', index === currentIndex);
    });

    updateDetails(currentIndex);
}

function moveWheel(direction) {
    const total = cards.length;
    currentIndex = (currentIndex + direction + total) % total;
    updateWheel();
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') moveWheel(-1);
    if (e.key === 'ArrowRight') moveWheel(1);
});

updateWheel();