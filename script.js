let gameSeq = [];
let userSeq = [];
let highScore = 0;

let btns = ["yellow", "red", "purple", "green"];


let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game is started");
        started = true;

        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");  //new class is made 'flash' and when it trigger bg color is change to white
    setTimeout(function () {  //the flash class is remove after 250ms
        btn.classList.remove("flash");
    }, 250);
};

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(function () {
        btn.classList.remove("userFlash");
    }, 250);
}

function levelUp() {

    userSeq = []; //to reset the user seq every time 

    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);  //random color is generate bw 0 to 3
    let randColor = btns[randIdx];  //random color is assigned according to random index from btns array
    let randBtn = document.querySelector(`.${randColor}`); //random color is select and assign in randbtn
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);  //after level up the btnflash function is call and randBtn is activate
}

let h3 = document.querySelector("#highScore");

function checkAns(idx) {
    // console.log("curr level : "+ level);

    if (userSeq[idx] == gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    }
    else {
        if (level > highScore) {
            highScore = level;
            h3.innerText = `High Score : ${highScore}`;
        }

        h2.innerHTML = `Game over! your score was <b>${level}</b> <br> Press any key to restart the game.`;

        document.body.classList.add("game-over");
        document.body.style.backgroundColor = "red";

        setTimeout(function () {
            document.body.style.backgroundColor = "white";
            document.body.classList.remove("game-over");
        }, 500);

        reset();
    }


}

function btnPress() {
    let btn = this;
    userFlash(btn); //this make our buttons flash when clicked

    let userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {  //this function is made to again start the game from level 0
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}     
