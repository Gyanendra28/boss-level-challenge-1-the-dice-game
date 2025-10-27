// Dice 1
var randomNumer1 = Math.floor(Math.random() * 6) + 1;
var path1 = "./images/dice" + randomNumer1 + ".png";
document.querySelectorAll("img")[0].setAttribute("src", path1);

// Dice 2
var randomNumer2 = Math.floor(Math.random() * 6) + 1;
var path2 = "./images/dice" + randomNumer2 + ".png";
document.querySelectorAll("img")[1].setAttribute("src", path2);

// Game Conclusion
if(randomNumer1 > randomNumer2) {
    document.querySelector("h1").innerHTML = "Player 1 Wins! 🚩";
} else if(randomNumer1 === randomNumer2) {
    document.querySelector("h1").innerHTML = "Draw!";
} else {
    document.querySelector("h1").innerHTML = "Player 2 Wins! 🚩"
}