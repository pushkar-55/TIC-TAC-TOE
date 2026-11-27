
let player = "X";

let boxes = document.querySelectorAll(".game button");

let message = document.getElementById("message");

let restart = document.getElementById("restart");

let gameOver = false;

let win = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Click on boxes
for (let i = 0; i < boxes.length; i++) {

    boxes[i].addEventListener("click", function() {

        if (boxes[i].innerText == "" && gameOver == false) {

            boxes[i].innerText = player;

            checkWinner();

            if (gameOver == false) {

                if (player == "X") {
                    player = "O";
                }
                else {
                    player = "X";
                }

                message.innerText = "Player " + player + "'s Turn";
            }
        }
    });
}

// Check winner
function checkWinner() {

    for (let i = 0; i < win.length; i++) {

        let a = win[i][0];
        let b = win[i][1];
        let c = win[i][2];

        if (
            boxes[a].innerText != "" &&
            boxes[a].innerText == boxes[b].innerText &&
            boxes[b].innerText == boxes[c].innerText
        ) {

            message.innerText = "Player " + player + " Wins!";

            gameOver = true;

            return;
        }
    }

    let draw = true;

    for (let i = 0; i < boxes.length; i++) {

        if (boxes[i].innerText == "") {
            draw = false;
        }
    }

    if (draw == true) {

        message.innerText = "Match Draw!";

        gameOver = true;
    }
}

// Restart game
restart.addEventListener("click", function() {

    for (let i = 0; i < boxes.length; i++) {
        boxes[i].innerText = "";
    }

    player = "X";

    gameOver = false;

    message.innerText = "Player X's Turn";
});
