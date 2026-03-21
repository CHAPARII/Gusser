let mode=""
let round=0
let score=0
let correctAnswer=""

const logos=[
{name:"Amazon",img:"images/logos/amazon.png"},
{name:"Google",img:"images/logos/google.png"},
{name:"Facebook",img:"images/logos/facebook.png"},
{name:"Microsoft",img:"images/logos/microsoft.png"},
{name:"Instagram",img:"images/logos/instagram.png"}
]

const flags=[
{name:"India",img:"images/flags/india.png"},
{name:"USA",img:"images/flags/usa.png"},
{name:"Japan",img:"images/flags/japan.png"},
{name:"France",img:"images/flags/france.png"},
{name:"Brazil",img:"images/flags/brazil.png"}
]

function startGame(selected){
mode=selected
round=0
score=0
document.getElementById("menu").classList.add("hidden")
document.getElementById("game").classList.remove("hidden")
nextRound()
}

function nextRound(){
round++
if(round>10){
endGame()
return
}

document.getElementById("round").innerText="Round "+round+" / 10"
document.getElementById("score").innerText="Score "+score

let data=mode==="logo"?logos:flags
let question=data[Math.floor(Math.random()*data.length)]
correctAnswer=question.name

document.getElementById("questionImage").src=question.img

let options=[question.name]

while(options.length<4){
let random=data[Math.floor(Math.random()*data.length)].name
if(!options.includes(random)) options.push(random)
}

options.sort(()=>Math.random()-0.5)

const optionsDiv=document.getElementById("options")
optionsDiv.innerHTML=""

options.forEach(opt=>{
let btn=document.createElement("div")
btn.className="option"
btn.innerText=opt
btn.onclick=()=>selectOption(btn,opt)
optionsDiv.appendChild(btn)
})
}

function selectOption(btn,selected){
let all=document.querySelectorAll(".option")

all.forEach(b=>b.onclick=null)

if(selected===correctAnswer){
btn.classList.add("correct")
score++
}else{
btn.classList.add("wrong")
all.forEach(b=>{
if(b.innerText===correctAnswer) b.classList.add("correct")
})
}

setTimeout(nextRound,1000)
}

function endGame(){
document.getElementById("game").classList.add("hidden")
document.getElementById("result").classList.remove("hidden")
document.getElementById("finalScore").innerText="Your Score: "+score+" / 10"
}

function goMenu(){
document.getElementById("result").classList.add("hidden")
document.getElementById("menu").classList.remove("hidden")
}