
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


















