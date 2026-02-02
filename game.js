let gameGuess = [];
let humanGuess = [];
let h2 = document.querySelector("h2");

let start = false;
let level = 0;

document.addEventListener("keypress",function(){
  if(start == false){
    console.log("Game Started");
    start = true;
    levelUp();
  }
  
});

let btns = ["purple","blue","brown","sky"];

function btnFlash(btn){
  btn.classList.add("flash");
  setTimeout(function(){
    btn.classList.remove("flash");
  },250)
}
function checkAns(idx){
  if(humanGuess[idx] == gameGuess[idx]){
    if(humanGuess.length==gameGuess.length){
      setTimeout(levelUp,1000);
    }
  }else{
    h2.innerHTML = `Game Over Your Score was <b> ${level-1} </b> Press any key to start`;
    document.querySelector("body").style.backgroundColor = "red";
    setTimeout(function(){
      document.querySelector("body").style.backgroundColor = "white";
    },150)
    reset();
  }
}

function levelUp(){
  humanGuess=[];
  level++;
  h2.innerText = `Level ${level}`;
  let randmIndex = Math.floor(Math.random() * btns.length);
  let randomColor = btns[randmIndex];
  let randombtn = document.querySelector(`.${randomColor}`);
  gameGuess.push(randomColor);
  btnFlash(randombtn);
}
function reset(){
  start = false;
  level = 0;
  gameGuess = [];
  humanGuess = [];
}

let allBtn = document.querySelectorAll("button");

for(let btn of allBtn){
  btn.addEventListener("click",function(){
    btnFlash(btn);
    let btnclr = btn.getAttribute("id");
    humanGuess.push(btnclr);
    checkAns(humanGuess.length-1);
  });
}
