let starthomescore = 0 
let startguestscore = 0
let homeScore = document.getElementById("Home")
let guestScore = document.getElementById("Guest")

function incrementone() {
    starthomescore = starthomescore + 1
    homeScore.textContent = starthomescore
}
function incrementtwo() {
    starthomescore = starthomescore + 2
    homeScore.textContent = starthomescore
}
function incrementthree() {
    starthomescore = starthomescore + 3
    homeScore.textContent = starthomescore
}
function increment_one() {
    startguestscore = startguestscore + 1
    guestScore.textContent = startguestscore
}
function increment_two() {
    startguestscore = startguestscore + 2
    guestScore.textContent = startguestscore
}
function increment_three() {
    startguestscore = startguestscore + 3
    guestScore.textContent = startguestscore
}

function resetbutton() {
    guestScore.textContent = 0
    homeScore.textContent = 0
}