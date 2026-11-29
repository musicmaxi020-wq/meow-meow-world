
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
let started = false;

const colors = [
    "#ff8fcb",
    "#ffffff",
    "#ffe66d",
    "#9effff",
    "#c8a2ff"
];

// START WEBSITE
function startWebsite() {

    if (started) return;

    started = true;

    document.getElementById("cover")
        .classList.add("hide");

    document.getElementById("main-content")
        .classList.add("show");

    // BIG FIREWORK CELEBRATION
    for (let i = 0; i < 15; i++) {
        setTimeout(randomFirework, i * 250);
    }

    // RAINING CATS
    setInterval(makeCat, 180);
}


// FIREWORKS
function createFirework(x, y) {

    for (let i = 0; i < 60; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100,
            color: colors[
                Math.floor(Math.random() * colors.length)
            ]
        });

    }

}

function randomFirework() {

    createFirework(
        Math.random() * canvas.width,
        Math.random() * canvas.height * 0.65
    );

}

function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach((p, index) => {

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life--;

        ctx.globalAlpha = p.life / 100;
        ctx.fillStyle = p.color;

        ctx.fillRect(p.x, p.y, 4, 4);

        if (p.life <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


// RAINING CATS
const catContainer = document.getElementById("cats");

const catTypes = [
    "🐱",
    "🐈",
    "😺",
    "🐈‍⬛",
    "😻"
];

function makeCat() {

    const cat = document.createElement("div");

    cat.classList.add("cat");

    cat.innerText =
        catTypes[Math.floor(Math.random() * catTypes.length)];

    cat.style.left = Math.random() * 100 + "vw";

    cat.style.animationDuration =
        (Math.random() * 4 + 3) + "s";

    cat.style.fontSize =
        (Math.random() * 20 + 20) + "px";

    catContainer.appendChild(cat);

    setTimeout(() => {
        cat.remove();
    }, 8000);

}


// MORE CATS BUTTON
function makeItRain() {

    for (let i = 0; i < 40; i++) {
        setTimeout(makeCat, i * 70);
    }

    for (let i = 0; i < 8; i++) {
        setTimeout(randomFirework, i * 150);
    }

}


// RANDOM TAGALOG BANAT
const banats = [

    "Meow Meow Meow Meow Meow Meow Meow Meow Meow. 😭",

    "Meow Meow Meow Meow Meow Meow Meow .",

    "Meow Meow Meow Meow Meow Meow Meow Meow",

    "Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow.",

    "Meow Meow Meow Meow Meow Meow.",

    "Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow.",

    "Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow.",

    "Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow.",

    "Meow Meow Meow Meow.",

    "Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow.",

    "Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow.",

    "Meow Meow Meow Meow Meow Meow Meow Meow. 😭",

    "Meow Meow Meow Meow Meow Meow",

    "Meow Meow Meow Meow Meow Meow Meow Meow.",

    "Meow Meow Meow Meow Meow Meow Meow Meow Meow Meow"

];

function nextBanat() {

    const randomIndex = Math.floor(
        Math.random() * banats.length
    );

    document.getElementById("banat").innerText =
        banats[randomIndex];

}


// RESIZE CANVAS
window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});
