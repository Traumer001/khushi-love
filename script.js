
const canvas = document.getElementById("love-scene");
const startBtn = document.getElementById("start-btn");
const intro = document.getElementById("intro");
const letterScreen = document.getElementById("letter-screen");
const memoryScreen = document.getElementById("memory-screen");
const memoryBtn = document.getElementById("memory-btn");

let scene, camera, renderer, heart, stars;
let heartParticles;
let mouseX = 0, mouseY = 0;
let clock = new THREE.Clock();

init3D();
animate();

// ==================== THREE JS ====================

function init3D() {
    scene = new THREE.Scene();
    scene.background = null;
    scene.fog = new THREE.FogExp2("#1b071f", 0.035);

    camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        100
    );
    camera.position.z = 12;

   renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true});
renderer.setClearColor(0x000000, 0);
    

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    scene.add(new THREE.AmbientLight(0xffffff, 1.5));

    const pinkLight = new THREE.PointLight("#ff246b", 40, 30);
    pinkLight.position.set(3, 3, 5);
    scene.add(pinkLight);

    const redLight = new THREE.PointLight("#ff0044", 35, 30);
    redLight.position.set(-4, -3, 4);
    scene.add(redLight);

    // Heart particle geometry
    createHeart();

    // Stars
    createStars();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
        mouseX = (e.clientX / window.innerWidth - .5) * 2;
        mouseY = (e.clientY / window.innerHeight - .5) * 2;
    });
}
function createHeart() {
    const count = 2600;
    const positions = [];
    const colors = [];

    for (let i = 0; i < count; i++) {
        const t = Math.random() * Math.PI * 2;

        // Parametric heart shape
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = 13 * Math.cos(t)
            - 5 * Math.cos(2*t)
            - 2 * Math.cos(3*t)
            - Math.cos(4*t);

        // Fill interior randomly
        const fill = Math.sqrt(Math.random());

        positions.push(
            x * fill * 0.23,
            y * fill * 0.23,
            (Math.random() - 0.5) * 1.3
        );

        const pink = new THREE.Color();
        pink.setHSL(
            0.93 + Math.random() * 0.04,
            0.85,
            0.55 + Math.random() * 0.35
        );

        colors.push(pink.r, pink.g, pink.b);
    }

    const geometry = new THREE.BufferGeometry();

    geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
    );

    geometry.setAttribute(
        "color",
        new THREE.Float32BufferAttribute(colors, 3)
    );

    const material = new THREE.PointsMaterial({
    size: 0.065,
    vertexColors: true,
    transparent: true,
    opacity: 1,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
});

    heartParticles = new THREE.Points(geometry, material);
    heart = heartParticles;
    scene.add(heart);
}

function createStars() {
    const count = 1500;
    const positions = [];

    for (let i = 0; i < count; i++) {
        positions.push(
            (Math.random() - .5) * 45,
            (Math.random() - .5) * 35,
            (Math.random() - .5) * 35
        );
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
    );

    const material = new THREE.PointsMaterial({
        color: "#ffc5db",
        size: 0.035,
        transparent: true,
        opacity: 0.7
    });

    stars = new THREE.Points(geometry, material);
    scene.add(stars);
}

function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// ==================== ANIMATION ====================

function animate() {
    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    if (heart) {
        heart.rotation.y = Math.sin(elapsed * 0.3) * 0.35 + mouseX * 0.15;
        heart.rotation.x = mouseY * 0.12;

        const pulse = 1 + Math.sin(elapsed * 2.5) * 0.045;
        heart.scale.set(pulse, pulse, pulse);
    }

    if (stars) {
        stars.rotation.y = elapsed * 0.015;
    }

    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.025;
    camera.position.y += (-mouseY * 0.4 - camera.position.y) * 0.025;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

// ==================== FLOATING PARTICLES ====================

function createFloatingParticle() {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.innerHTML = ["🌹", "♥", "✦", "💗", "✨", "🌸"][
    Math.floor(Math.random() * 6)
];

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.top = (70 + Math.random() * 30) + "vh";
    particle.style.fontSize = (12 + Math.random() * 25) + "px";
    particle.style.animationDuration = (5 + Math.random() * 7) + "s";

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 12000);
}

setInterval(createFloatingParticle, 350);

// ==================== OPEN EXPERIENCE ====================

startBtn.addEventListener("click",()=>{
  intro.classList.add("hidden");
  letterScreen.classList.remove("hidden");
  document.getElementById("envelope-stage").classList.remove("hidden");
  document.getElementById("actual-letter").classList.add("hidden");
});
const openEnvelopeBtn = document.getElementById("open-envelope");


openEnvelopeBtn.addEventListener("click",()=>{
  const envelopeStage = document.getElementById("envelope-stage");
  const actualLetter = document.getElementById("actual-letter");
  const envelope = document.querySelector(".envelope");

  openEnvelopeBtn.disabled = true;
  envelope.classList.add("opening");

  setTimeout(()=>{
  envelopeStage.classList.add("hidden");
  actualLetter.classList.remove("hidden");

  startRosePetals();
  showLetter();
}, 1000);
});


// ==================== LETTER ====================

function showLetter() {
    const message = `Mujhe maaf kar dena yrr, ki maine tujhe hurt kiya.

Mujhe pata hai ki sirf ek sorry kehne se sab kuch pehle jaisa nahi ho sakta, lekin main chahta hoon ki ye sorry meri galti ko samajhne aur apne pyaar ko sachche dil se jatane ka ek tareeka ho.

I truly love you. ❤️

Tum mere liye bahut maayne rakhti ho, aur tumhari feelings bhi mere liye utni hi important hain.

Main tumse ye nahi kehta ki tum mere ishare par chalo. Bas itni si umeed hai ki tum samajh sako mujhe, mere pyaar ko aur meri galti ko.

Mujhe ye sab cheezein dekh kar bahut bura lagta hai. Main bhi hurt hota hoon, aur shayad kabhi-kabhi apni feelings sahi tareeke se express nahi kar pata.

Agar tujhe lagta hai ki main teri life mein koi problem hoon, toh mujhe sach bata dena. Main teri baat samajhne ki koshish karunga.

Main bas chahta hoon ki hum ek doosre ki feelings ko samjhein, bina ek doosre ko hurt kiye.

Main tujhse bahut pyaar karta hoon yrr. ❤️`;

    const textElement = document.getElementById("typed-message");
    let i = 0;

    textElement.textContent = "";
    document.getElementById("signature").textContent = "";

    function typeWriter() {
        if (i < message.length) {
            textElement.textContent += message.charAt(i);
            i++;

            letterScreen.scrollTop = letterScreen.scrollHeight;

            setTimeout(typeWriter, 28);
        } else {
            document.getElementById("signature").textContent =
                "I LOVE YOU, KHUSHI ❤️";

            memoryBtn.classList.remove("hidden");
        }
    }

    typeWriter();
}

// ==================== MEMORIES ====================

memoryBtn.addEventListener("click", () => {
    letterScreen.classList.add("hidden");
    memoryScreen.classList.remove("hidden");
});
// ===== MUSIC BUTTON =====

const musicButton = document.getElementById("music-toggle");

const music = new Audio("music.mp3");
music.loop = true;
music.volume = 0.4;

musicButton.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicButton.textContent = "♫ Music Playing";
            musicButton.classList.add("playing");
        } catch (error) {
            musicButton.textContent = "Music unavailable";
        }
    } else {
        music.pause();
        musicButton.textContent = "♫ Play Our Music";
        musicButton.classList.remove("playing");
    }
});
// ===== ROSE SURPRISE BUTTON =====

const roseBtn = document.getElementById("rose-btn");
const roseScreen = document.getElementById("rose-screen");

roseBtn.addEventListener("click", () => {
    memoryScreen.classList.add("hidden");
    roseScreen.classList.remove("hidden");
});
// ===== FINAL SCREEN NAVIGATION =====

const finalBtn = document.getElementById("final-btn");
const finalScreen = document.getElementById("final-screen");
const celebrateBtn = document.getElementById("celebrate-btn");
const celebration = document.getElementById("celebration");

finalBtn.addEventListener("click", () => {
    roseScreen.classList.add("hidden");
    finalScreen.classList.remove("hidden");
});

// ===== FINAL CELEBRATION =====

celebrateBtn.addEventListener("click", () => {
    celebration.classList.remove("hidden");

    for (let i = 0; i < 35; i++) {
        setTimeout(createFloatingParticle, i * 100);
    }

    celebrateBtn.textContent = "A Little Love Sent ❤️";
    celebrateBtn.disabled = true;
});
// ===== HEART TOUCH SURPRISE =====

const heartTouchBtn = document.getElementById("heart-touch-btn");
const heartSecret = document.getElementById("heart-secret");

heartTouchBtn.addEventListener("click", () => {
    heartSecret.classList.remove("hidden");

    heartTouchBtn.textContent = "My Heart Is Yours ❤️";

    // Heart particle celebration
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            createFloatingParticle();
        }, i * 80);
    }

    heartTouchBtn.disabled = true;
});
// Romantic falling rose petals

function createRosePetal() {
  const petal = document.createElement("div");
  petal.className = "rose-petal";
  petal.textContent = ["🌹", "🌸", "💗"][Math.floor(Math.random() * 3)];

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.animationDuration = (6 + Math.random() * 6) + "s";
  petal.style.fontSize = (14 + Math.random() * 18) + "px";

  document.body.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 12000);
}

let petalInterval;

function startRosePetals() {
  if (petalInterval) return;
  petalInterval = setInterval(createRosePetal, 700);
}
// Star wish surprise

const starBtn = document.getElementById("star-btn");
const starMessage = document.getElementById("star-message");

starBtn.addEventListener("click", () => {
  starMessage.classList.remove("hidden");
  starBtn.textContent = "Your Wish Is in the Stars ❤️";
  starBtn.disabled = true;

  for (let i = 0; i < 20; i++) {
    setTimeout(createFloatingParticle, i * 150);
  }
});

/* Shooting stars */

function createShootingStar() {
  const star = document.createElement("div");
  star.className = "shooting-star";

  star.style.top = Math.random() * 45 + "vh";
  star.style.left = Math.random() * 40 + "vw";

  document.body.appendChild(star);

  setTimeout(() => {
    star.remove();
  }, 1600);
}

setInterval(() => {
  if (Math.random() > 0.4) {
    createShootingStar();
  }
}, 4000);
// Secret heart messages

const secretHeartBtn = document.getElementById("secret-heart-btn");
const secretHeartMessage = document.getElementById("secret-heart-message");

const heartMessages = [
  "You are one of the most beautiful chapters of my life. ❤️",
  "Even the stars feel less beautiful when I think of your smile. ✨",
  "I don't want perfection, I just want us to understand each other. 💗",
  "If I could give you one thing, it would be the ability to see yourself through my eyes. 🌹",
  "Your happiness matters to me, even on days when I don't know how to express it. ❤️",
  "Some people feel like home... and you have always been a special feeling to me. 🏡",
  "No matter what, I hope life gives you a thousand reasons to smile. 💖"
];

let heartMessageIndex = 0;

secretHeartBtn.addEventListener("click", () => {
  secretHeartMessage.textContent =
    heartMessages[heartMessageIndex % heartMessages.length];

  heartMessageIndex++;

  secretHeartBtn.textContent = "💖";

  for (let i = 0; i < 5; i++) {
    setTimeout(createFloatingParticle, i * 200);
  }
});
