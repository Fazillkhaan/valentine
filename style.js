// 1. Define variables at the top
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("nobtn");
const dateBtn = document.getElementById("dateBtn");
let scale = 1;

// 2. The "No" button dodging logic (Keep your existing code here)
noBtn.addEventListener("click", () => {
    scale += 0.25;
    yesBtn.style.transform = `scale(${scale})`;
    noBtn.style.transform = `translateX(${Math.random() * 40 - 20}px)`;
    
    if (scale >= 3) {
        yesBtn.style.position = "fixed";
        yesBtn.style.top = "50%";
        yesBtn.style.left = "50%";
        yesBtn.style.transform = "translate(-50%, -50%) scale(6)";
        yesBtn.style.zIndex = "9999";
    }
});

// 3. The "Yes" button click - This triggers everything at once
yesBtn.addEventListener("click", () => {
    // Fire confetti
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff69b4', '#ff1493', '#ffffff']
    });

    // Change text
    yesBtn.innerHTML = "chalo date pe chalte hai ❤️";

    // SHOW the secret button in the corner
    dateBtn.style.display = "block";
});

// 4. Secret button action
dateBtn.addEventListener("click", () => {
    alert("Opening our virtual date! ❤️");
    window.location.href = "date.html";
});