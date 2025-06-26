
let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector(".reset-btn");
let newbutton = document.querySelector(".new-btn");
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turno = true; 

const winpat = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];


boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turno) {
      box.innerText = "O";
    } else {
      box.innerText = "X";
    }
    box.disabled = true;
    turno = !turno;
    checkwinner();
  });
});


const disabledboxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
  });
};


const enabledboxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
  });
};


const showwinner = (winner) => {
  msg.innerText = `🎉 Congratulations, winner is ${winner}`;
  msg.classList.add("show");             
  msgcontainer.classList.remove("hide"); 
  disabledboxes();                       
};


const checkwinner = () => {
  for (let pattern of winpat) {
    let pos1 = boxes[pattern[0]].innerText;
    let pos2 = boxes[pattern[1]].innerText;
    let pos3 = boxes[pattern[2]].innerText;

    if (pos1 !== "" && pos2 !== "" && pos3 !== "") {
      if (pos1 === pos2 && pos2 === pos3) {
        showwinner(pos1);
        return;
      }
    }
  }
  let isDraw = true;
  boxes.forEach((box) => {
    if (box.innerText === "") {
      isDraw = false;
    }
  });

  if (isDraw) {
    msg.innerText = "🟥 Game Draw ";
    msg.classList.add("show");
    msgcontainer.classList.remove("hide");
    disabledboxes();
  }

};
const resetgame = () => {
  turno = true;
  enabledboxes();
  msg.innerText = "";
  msg.classList.remove("show");
  msgcontainer.classList.add("hide");
};


resetbtn.addEventListener("click", resetgame);
newbutton.addEventListener("click", resetgame);
