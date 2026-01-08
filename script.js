// ================== SCROLL REVEAL ==================
const sections = document.querySelectorAll("section");
const heroImage = document.querySelector(".hero-image");

const revealSection = () => {
    const triggerBottom = window.innerHeight / 1.2;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top; 
        if(sectionTop < triggerBottom){
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        } else {
            section.style.opacity = "0";
            section.style.transform = "translateY(50px)";
        }
    });

    // reveal hero image
    const heroTop = heroImage.getBoundingClientRect().top;
    if(heroTop < triggerBottom){
        heroImage.style.opacity = "1";
        heroImage.style.transform = "translateY(0)";
    }
};

// Initial call
revealSection();
window.addEventListener("scroll", revealSection);

// ================== THEME TOGGLE ==================
const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});

// ================== SCROLL PROGRESS BAR ==================
const progressBar = document.getElementById("progress-bar");
window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + "%";
});

// ================== SKILL CIRCULAR ANIMATION ==================
const circles = document.querySelectorAll(".progress-circle");

circles.forEach(circle => {
    const value = parseInt(circle.className.match(/\d+$/)) || 0; // default 0
    let percent = 0;
    const target = parseInt(circle.querySelector("span").innerText) || 0;
    
    const animate = setInterval(() => {
        percent++;
        if(percent <= target){
            circle.style.background = `conic-gradient(#4dd0e1 ${percent}%, #1a1f4f ${percent}%)`;
            circle.querySelector("span").innerText = `${percent}%`;
        } else clearInterval(animate);
    }, 15);
});

// ================== CUSTOM CURSOR ==================
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});

const dolphinContainer = document.querySelector(".dolphin-container");
const dolphin = document.querySelector(".dolphin");
const bubbleLayer = document.querySelector(".bubble-layer");

let isTopLeft = false;

/* Bubble generator */
function createBubble(x, y) {
    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.style.left = x + "px";
    bubble.style.top = y + "px";
    bubbleLayer.appendChild(bubble);

    setTimeout(() => bubble.remove(), 1600);
}

/* Dolphin swim function */
function dolphinMove() {
    dolphinContainer.classList.add("swimming");

    // Bubble trail
    const bubbleInterval = setInterval(() => {
        const rect = dolphin.getBoundingClientRect();
        createBubble(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }, 120);

    if (isTopLeft) {
        dolphinContainer.classList.remove("top-left");
        dolphinContainer.classList.add("bottom-right");
    } else {
        dolphinContainer.classList.remove("bottom-right");
        dolphinContainer.classList.add("top-left");
    }

    isTopLeft = !isTopLeft;

    setTimeout(() => {
        dolphinContainer.classList.remove("swimming");
        clearInterval(bubbleInterval);
    }, 1400);
}

/* Use pointerdown for universal click/touch support */
dolphinContainer.addEventListener("pointerdown", (e) => {
    e.preventDefault(); // prevents scrolling/selection on touch
    dolphinMove();
});
