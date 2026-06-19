
"use client";

import { useEffect, useState } from "react";
import { Trophy, Heart, Timer, RotateCcw } from "lucide-react";

export default function Home(){


const randomNumber = () =>
Math.floor(Math.random()*30)+1;



const [number,setNumber] = useState(randomNumber());

const [guess,setGuess] = useState("");

const [message,setMessage] =
useState("Guess the secret number ");


const [attempts,setAttempts]=useState(0);

const [score,setScore]=useState(0);

const [lives,setLives]=useState(3);

const [time,setTime]=useState(30);

const [streak,setStreak]=useState(0);

const [gameOver,setGameOver]=useState(false);




// timer

useEffect(()=>{


if(time===0){
setGameOver(true);
return;
}


const timer=setInterval(()=>{

setTime(prev=>prev-1)

},1000)



return ()=>clearInterval(timer);


},[time]);





const checkGuess=()=>{


if(gameOver) return;



const value=Number(guess);



if(!value || value<1 || value>30){

setMessage("Enter number between 1-30 ");
return;

}



setAttempts(attempts+1);



if(value===number){


setScore(score+100);

setStreak(streak+1);


setMessage(
` Correct! +100 points`
);


setNumber(randomNumber());

setGuess("");



}

else{


setLives(lives-1);

setStreak(0);



if(value>number)

setMessage(" Too High");

else

setMessage("Too Low");




if(lives-1===0){

setGameOver(true);

setMessage(
` Game Over! Number was ${number}`
)

}


}



setGuess("");

}







const restart=()=>{


setNumber(randomNumber());

setGuess("");

setAttempts(0);

setScore(0);

setLives(3);

setTime(30);

setStreak(0);

setGameOver(false);

setMessage(
"New Game Started 🎮"
);


}





return (


<main
className="
min-h-screen
flex
items-center
justify-center
bg-[#3C5469]
p-5
text-white
">



<div
className="
w-full
max-w-md
bg-[#7EA0AE]
backdrop-blur-xl
border
border-white/20
rounded-3xl
p-8
shadow-2xl
text-center
">



<h1
className="
text-4xl
font-black
mb-2
"
>

 Number Master

</h1>



<p
className="
text-gray-200
mb-6
">

Guess the number 1 - 30

</p>





<div
className="
grid
grid-cols-3
gap-3
mb-6
">


<div className="bg-[#3C5469] p-3 rounded-xl">



 <Trophy 
    size={25}
    className="mx-auto text-yellow-400" 
  />

<p>{score}</p>

</div>



<div className="bg-[#3C5469] p-3 rounded-xl">
<Heart size={25}   className="mx-auto text-red-500"  fill="red" />


<p>{lives}</p>

</div>



<div className=" p-3 rounded-xl bg-[#3C5469]">
<Timer size={25}    className="mx-auto text-blue-400" />


<p>{time}</p>

</div>


</div>





<div
className="
text-2xl
mb-5
font-bold
"
>

 Streak {streak}

</div>






<input


disabled={gameOver}


value={guess}


onChange={(e)=>
setGuess(e.target.value)
}


onKeyDown={(e)=>{

if(e.key==="Enter")
checkGuess();

}}


placeholder="Enter your guess"


className="
w-full
p-4
rounded-xl

text-center
text-xl
outline-none
bg-[#3C5469]
"

 />





<button


onClick={checkGuess}


disabled={gameOver}


className="
mt-5
w-full
bg-indigo-800
py-4
rounded-xl
font-bold
text-lg
hover:bg-indigo-700
transition
"


>

Check 

</button>






<div

className="
mt-6
p-4
rounded-xl
bg-[#3C5469]
text-lg
"

>

{message}

</div>





<p className="
mt-4
text-gray-200
">

Attempts: {attempts}

</p>





<button


onClick={restart}


className="
mt-5
bg-[#336276]
text-white
px-6
py-3
rounded-xl
font-bold
"


>

Restart 

</button>




</div>



</main>


)

}
























// "use client";

// import { useState } from "react";

// export default function Home() {

//   const generateNumber = () => Math.floor(Math.random() * 10) + 1;


//   const [input, setInput] = useState("");
//   const [attempts, setAttempts] = useState(0);
//   const [result, setResult] = useState(generateNumber());
//   const [message, setMessage] = useState(
//     "Guess a number between 1 and 10 🎯"
//   );

//   const [status, setStatus] = useState(
//     "bg-white/20"
//   );


//   const checkNumber = () => {

//     const guess = Number(input);


//     if(!guess || guess < 1 || guess > 10){

//       setMessage("Please enter number 1 to 10 ⚠️");
//       return;

//     }


//     setAttempts(attempts + 1);



//     if(guess === result){

//       setMessage(
//         `Correct! You guessed it in ${attempts + 1} attempts `
//       );

//       setStatus(
//         "bg-green-500/80"
//       );


//     }

//     else if(guess > result){

//       setMessage(
//         "Your number is too high "
//       );

//       setStatus(
//         "bg-orange-500/80"
//       );


//     }

//     else{

//       setMessage(
//         "Your number is too low "
//       );

//       setStatus(
//         "bg-yellow-500/80"
//       );

//     }


//     setInput("");

//   };



//   const resetGame = ()=>{

//     setResult(generateNumber());

//     setAttempts(0);

//     setMessage(
//       "New game started  Guess a number"
//     );

//     setStatus(
//       "bg-white/20"
//     );

//   }



//   return (


//     <main
//     className="
//     min-h-screen
//     flex
//     items-center
//     justify-center
//     bg-gradient-to-br
//     from-purple-600
//     via-blue-600
//     to-indigo-800
//     p-5
//     ">


//       <div
//       className="
//       w-full
//       max-w-md
//       rounded-3xl
//       bg-white/10
//       backdrop-blur-xl
//       shadow-2xl
//       p-8
//       text-center
//       text-white
//       ">


//         <h1
//         className="
//         text-4xl
//         font-bold
//         mb-3
//         ">
//           Guess Master 
//         </h1>


//         <p
//         className="
//         text-white/80
//         ">
//           Guess the hidden number
//         </p>


//         <h2
//         className="
//         text-xl
//         mt-2
//         ">
//           Between 1 - 10
//         </h2>



//         <input

//         type="number"

//         value={input}

//         onChange={(e)=>
//           setInput(e.target.value)
//         }


//         onKeyDown={(e)=>{

//           if(e.key==="Enter"){
//             checkNumber()
//           }

//         }}


//         placeholder="Enter number"

//         className="
//         mt-8
//         w-full
//         rounded-xl
//         p-4
//         text-black
//         text-center
//         text-xl
//         outline-none
//         "
//         />



//         <button

//         onClick={checkNumber}

//         className="
//         mt-5
//         w-full
//         bg-black
//         py-3
//         rounded-xl
//         text-lg
//         font-semibold
//         hover:scale-105
//         transition
//         "
//         >

//           Check Answer

//         </button>



//         <button

//         onClick={resetGame}

//         className="
//         mt-3
//         w-full
//         bg-white/20
//         py-3
//         rounded-xl
//         hover:bg-white/30
//         transition
//         "
//         >

//           Restart Game 

//         </button>




//         <div

//         className={`
//         mt-6
//         p-5
//         rounded-xl
//         text-lg
//         transition
//         ${status}
//         `}

//         >

//           {message}

//         </div>




//         <div
//         className="
//         mt-5
//         text-sm
//         text-white/70
//         "
//         >

//           Attempts: {attempts}

//         </div>



//       </div>


//     </main>


//   );
// }