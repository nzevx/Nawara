/* =========================
   PAGE NAVIGATION
========================= */

function switchScreen(id) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =========================
   OPEN LETTER
========================= */

function openLetter() {

    switchScreen("letter");

    startHearts();

}


/* =========================
   US / CATS
========================= */

function showUs() {

    switchScreen("us");

}

function bringTogether() {

    const cats = document.getElementById("usCats");
    const caption = document.getElementById("usCaption");
    const nextBtn = document.getElementById("usNextBtn");

    cats.classList.add("together");

    caption.classList.add("swap");
    caption.innerHTML = "Different places. Same little world.";

    nextBtn.classList.add("show");

    createSparkle(window.innerWidth / 2, window.innerHeight / 2.5);

}


/* =========================
   THINGS I LOVE + REMINDERS
========================= */

function showThings() {

    switchScreen("things-section");

}


/* =========================
   SECRET STRAWBERRY
========================= */

function showStrawberry() {

    switchScreen("strawberry-section");

}

function foundStrawberry() {

    const field = document.getElementById("hiddenField");
    const reveal = document.getElementById("strawberryReveal");

    field.style.display = "none";
    reveal.classList.add("show");

    for (let i = 0; i < 12; i++) {

        setTimeout(() => {

            createSparkle(
                window.innerWidth / 2 + (Math.random() * 200 - 100),
                window.innerHeight / 2 + (Math.random() * 200 - 100)
            );

        }, i * 80);

    }

}


/* =========================
   CARD REVEAL
========================= */

function reveal(card) {

    card.classList.toggle("flipped");

    createSparkle(
        window.innerWidth / 2,
        window.innerHeight / 2
    );

}


/* =========================
   FINAL SECTION
========================= */

function finalSection() {

    switchScreen("final");

}


/* =========================
   PLAY STAGED FINAL REVEAL
========================= */

function playFinal() {

    document.getElementById("finalStep0").style.display = "none";

    const steps = document.getElementById("finalSteps");

    steps.classList.add("show");

    document.body.classList.add("love-mode");

    startHearts();

    const finalCat = document.getElementById("finalCat");
    const finalTitle = document.getElementById("finalTitle");

    finalTitle.textContent = "";

    const elements = steps.querySelectorAll("[data-step]");

    const delays = {
        "1": 400,
        "2": 2200,
        "3": 3600,
        "4": 6200,
        "5": 8400,
        "6": 10600
    };

    elements.forEach(el => {

        const step = el.getAttribute("data-step");

        setTimeout(() => {

            el.classList.add("show");

            if (step === "4") {
                finalCat.textContent = "🐈‍⬛　♡　🐈";
                createHeart();
            }

            if (step === "6") {

                for (let i = 0; i < 25; i++) {

                    setTimeout(() => {

                        createHeart();

                    }, i * 100);

                }

            }

        }, delays[step]);

    });

}


/* =========================
   FLOATING HEART
========================= */

function createHeart() {

    const heart = document.createElement("div");

    const hearts = ["♡", "♥", "💗", "💕", "🌸"];

    heart.className = "heart";

    heart.innerHTML =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}


/* =========================
   CONTINUOUS HEARTS
========================= */

function startHearts() {

    setInterval(() => {

        createHeart();

    }, 1800);

}


/* =========================
   SPARKLES
========================= */

function createSparkle(x, y) {

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.innerHTML = "✦";

    sparkle.style.left = x + "px";

    sparkle.style.top = y + "px";

    sparkle.style.fontSize =
        (12 + Math.random() * 20) + "px";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 2000);

}


/* =========================
   FINAL HEART EXPLOSION
========================= */

function createHeartExplosion() {

    for (let i = 0; i < 60; i++) {

        setTimeout(() => {

            const heart = document.createElement("div");

            const symbols = [
                "♡",
                "♥",
                "💗",
                "💕",
                "💖",
                "🌸",
                "✦"
            ];

            heart.className = "heart";

            heart.innerHTML =
                symbols[
                    Math.floor(Math.random() * symbols.length)
                ];

            heart.style.left =
                Math.random() * 100 + "vw";

            heart.style.fontSize =
                (15 + Math.random() * 30) + "px";

            heart.style.animationDuration =
                (3 + Math.random() * 4) + "s";

            document.body.appendChild(heart);

            setTimeout(() => {

                heart.remove();

            }, 7000);

        }, i * 50);

    }

}


/* =========================
   RANDOM SPARKLES (denser + glitter variety)
========================= */

const glitterSymbols = ["✦", "✧", "⋆", "･", "🌟", "💫", "✨"];

function createGlitterSparkle() {

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.innerHTML =
        glitterSymbols[Math.floor(Math.random() * glitterSymbols.length)];

    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";

    sparkle.style.fontSize =
        (10 + Math.random() * 22) + "px";

    sparkle.style.color =
        Math.random() > .5 ? "#f3b6d1" : "#e9c9ff";

    document.body.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 2000);

}

setInterval(createGlitterSparkle, 350);


/* =========================
   PERMANENT GLITTER FIELD
========================= */

function buildGlitterField() {

    const field = document.getElementById("glitterField");

    if (!field) return;

    const dotCount = 55;

    for (let i = 0; i < dotCount; i++) {

        const dot = document.createElement("div");

        dot.className = "glitter-dot";

        dot.style.left = Math.random() * 100 + "vw";
        dot.style.top = Math.random() * 100 + "vh";

        dot.style.animationDelay = (Math.random() * 4) + "s";
        dot.style.animationDuration = (2.5 + Math.random() * 3) + "s";

        const size = 2 + Math.random() * 3;
        dot.style.width = size + "px";
        dot.style.height = size + "px";

        field.appendChild(dot);

    }

}

buildGlitterField();