// ==========================================
// JAVASCRIPT CODE: Making the Web Come Alive!
// ==========================================

// 1. Get elements from our HTML
var colorButton = document.getElementById("magic-button");
var picture = document.getElementById("profile-pic");
var nameButton = document.getElementById("name-button");
var flyingHero = document.getElementById("flying-hero");
var titleText = document.querySelector("h1"); // Gets the biggest heading

// 2. Prepare a list of awesome colors
var colorfulList = ["pink", "lightgreen", "peachpuff", "lavender", "cyan", "khaki", "gold", "tomato"];

// ------------------------------------------
// Mission 1: Change Background & Fly!
// ------------------------------------------
colorButton.onclick = function () {
    // Pick 1 random color
    var randomColor = colorfulList[Math.floor(Math.random() * colorfulList.length)];

    // Command to change the HTML background color
    document.body.style.backgroundColor = randomColor;

    // Make the hero fly across the screen!
    flyingHero.style.left = "110%"; // Fly to the right side

    // Bring the hero back to the start after 3 seconds
    setTimeout(function () {
        flyingHero.style.left = "-100px";
    }, 3000);
};

// ------------------------------------------
// Mission 2: Show a Secret Message
// ------------------------------------------
picture.onclick = function () {
    // Show an alert box on the screen
    alert("KABOOM! 💥 Welcome to my secret superhero base!");
};

// ------------------------------------------
// Mission 3: Change Your Superhero Name!
// ------------------------------------------
nameButton.onclick = function () {
    // 'prompt' asks the user to type something in a popup
    var newName = prompt("What is your Superhero Name?", "Spider-Boy");

    // If they typed a name, change the title on the website!
    if (newName != null && newName != "") {
        titleText.innerHTML = "Hello! I am " + newName + " 🦸‍♂️";
    }
};
