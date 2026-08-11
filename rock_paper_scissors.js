< !DOCTYPE html >
  <html>
    <head>
      <title>Rock-Paper-Scissors</title>
    </head>
    <body>
      <p>Rock Paper Scissors</p>
      <button onclick="
            playGame('rock');
       
        ">Rock</button>

      <button onclick="
       playGame('paper');

        ">Paper</button>

      <button onclick="
      
        playGame('scissors');
        ">Scissors</button>

      <button onclick="
        score.wins=0;
        score.losses=0;
        score.ties=0;
        localStorage.removeItem('score');
        ">Reset Score</button>



      <script>
        let score= JSON.parse(localStorage.getItem('score'))
        if(score===null){
          score = {
            wins: 0,
            losses: 0,
            ties: 0
          }
        }

        function playGame(playerMove){
                const computerMove=pickComputerMove();

        let result='';

        if(playerMove==='scissors'){
                        if(computerMove==='scissors'){
          result = 'tie';
            }
        else if(computerMove==='paper'){
          result = 'You win';
            }
        else{
          result = 'You lose';
            }
            
                    }

        else if(playerMove==='rock'){
                if(computerMove==='rock'){
          result = 'tie';
        }
        else if(computerMove==='paper'){
          result = 'You lose';
        }
        else{
          result = 'you win';
        }
            }
        else if(playerMove==='paper'){
               
        if(computerMove==='paper'){
          result = 'tie';
        }
        else if(computerMove==='rock'){
          result = 'You win';
        }
        else{
          result = 'You lose';
        }
            }

        if(result==='You win'){
          score.wins += 1;
            }
        else if(result==='You lose'){
          score.losses += 1;
            }
        else{
          score.ties += 1;
            }
        localStorage.setItem('score',JSON.stringify(score));

        alert(`You picked ${playerMove}. Computer picked ${computerMove}.${result}.
        wins:${score.wins}, Losses:${score.losses},Ties:${score.ties}
        `)
                
            }


        function pickComputerMove(){
                const randomNumber=Math.random();
        let computerMove='';
        if(randomNumber>=0 && randomNumber<1/3){
          computerMove = 'rock';
        }
        else if(randomNumber>=2/3 && randomNumber<1){
          computerMove = 'paper';
        }
        else{
          computerMove = 'scissors'; 
        }
        return computerMove;
            }

      </script>
    </body>
  </html>