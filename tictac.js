let boxes = document.querySelectorAll(".box");
let resetgame= document.querySelector("#resetgame");
let newgame =document.querySelector("#new");
let messagebox =document.querySelector(".message-box");
let Winner = document.querySelector("#message");
let gamestart = document.querySelector("#start");
let player1=document.querySelector("#playerO");
let player2=document.querySelector("#playerX");

let turnO = true; 
let playernames = {
    O:"",
    X:""
};
start.addEventListener("click",() => {
    const player1input =player1.value;
    const player2input =player2.value;

    if(player1input && player2input) {
        playernames.O=player1input
        playernames.X =player2input;
        resetGame();

    }
    else {
        alert(" Enter names for both players");
    }

})
const Winpatterns =
[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

boxes.forEach ((box) => {
    box.addEventListener ("click",() => {

        console.log("box was clicked");
        if(turnO) {
            box.innerText ="O";
            box.style.color ="blue";
            turnO = false;
        
        }
        else {
            box.innerText ="X";
            box.style.color="green";
            turnO = true;
        }
        box.disabled =true;

        checkwinner();
    });
});

const disabledboxes = () => {
    for(let box of boxes) {
        box.disabled=true;
    }
};

const enabledboxes = () => {
    for(let box of boxes) {
        box.disabled=false;
        box.innerText ="";
    }
};


const showinner = (Winner) => {
    const Winnername =playernames[Winner];
    message.innerText = `Congratulations, ${Winnername} win🏆`;
    messagebox.classList.remove("hide");
    disabledboxes();

}
const checkwinner = () => {
    for (let pattern of Winpatterns) {
      let position1 = boxes[pattern[0]].innerText; 
      let position2 = boxes[pattern[1]].innerText; 
      let position3 = boxes[pattern[2]].innerText;  

      if(position1 !="" && position2 !="" && position3 !="") {
        if(position1 === position2 && position2 === position3) {
            console.log("Winner 🏆🎉",position1);

            showinner(position1);

        }
      }
    }
};
const resetGame = () => {
    turnO =true;
    enabledboxes();
    messagebox.classList.add("hide");

};
newgame .addEventListener("click",resetGame);
resetgame.addEventListener("click",resetGame);
