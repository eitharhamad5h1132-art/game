const rock =document.getElementById("rock");
const paper =document.getElementById("paper");
const scissors =document.getElementById("scissors");

const userScore_span = document.getElementById("user-scored")
const computerScore = document.getElementById("computer-scored")

const result = document.getElementById("result");
const scoreboard =document.querySelector("score-board");

let user = 0;
let computer = 0;
let roundresult = 0;

let userhand;
let computerhand;

function ComputerChoice() {
  let   randomnumber = Math.floor(Math.random()* 3);

        if (randomnumber === 0) {
           computerhand="rock";
        }

        else if(randomnumber ===1){
            computerhand="paper";

     }
       else if(randomnumber ===2){
            computerhand="scissors";

       } 
    }
    
    function calculateresult() {

if(
    (userhand ==="rock"&& computerhand ==="scissors") ||
     (userhand ==="paper"&& computerhand ==="rock") ||
      (userhand ==="scissors"&& computerhand ==="paper") 
     )

{
           user++;
           userScore.innerHtml =user;
           result.innerHtml =userhand +"beats" + computerhand +"you win!";
           roundresult ="user win!";

}

    else if(


 (computerhand ==="rock"&& userhand ==="scissors") ||
     (computerhand ==="paper"&& userhand ==="rock") ||
      (computerhand ==="scissors"&& userhand ==="paper") 

    ){



             computer++;
           computerScore.innerHtml =user;
           result.innerHtml =computerhand +"beats" + userhand +"you lose!";
           roundresult ="=computer win!";

    }
         else{

    result.innerHtml ="it is a draw!"
    roundresult ="draw";

  }
   }

   function changcolor(){
                  if(roundresult ==="user win!"){
                scoreboard.style.backroundcolor ="green";

  }


    else if(roundresult ==="computer win!"){
              
                scoreboard.Style.backroundcolor ="red";

  }

  else if(roundresult ==="draw"){

                    scoreboard.Style.backroundcolor ="blue";


         }
  }


   
             rock.addEventListener("click",()=>{
            userhand="rock";
            ComputerChoice();
            calculateresult();
            changcolor();

             })


              paper.addEventListener("click",()=>{
            userhand="paper";
            ComputerChoice();
            calculateresult();
            changcolor();

             })

              scissors.addEventListener("click",()=>{
            userhand="scissors";
            ComputerChoice();
            calculateresult();
            changcolor();

             })

             
