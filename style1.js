// Function for Dinner
function showDinnerMessage() {
    document.getElementById("dinnerBox").style.display = "block";
}

// Function for Movie
function showMovieMessage() {
    document.getElementById("movieBox").style.display = "block";
}

// Function to close any open message box
function closeMessages() {
    document.getElementById("dinnerBox").style.display = "none";
    document.getElementById("movieBox").style.display = "none";
}

// Close if she clicks outside the box
window.onclick = function(event) {
    if (event.target.className === "modal") {
        closeMessages();
    }
}
const giftBtn = document.getElementById("dateBtn");

// 2. Tell it what to do when clicked
giftBtn.addEventListener("click", () => {
    // This opens the new file
    window.location.href = "gift.html";
});