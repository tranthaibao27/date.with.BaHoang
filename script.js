// ======================
// ELEMENTS
// ======================

const screens = document.querySelectorAll(".screen");

const intro = document.getElementById("intro");

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page25 = document.getElementById("page25");
const page3 = document.getElementById("page3");
const page4 = document.getElementById("page4");
const page5 = document.getElementById("page5");
const page6 = document.getElementById("page6");
const cursor = document.getElementById("cursor");

const openBtn = document.getElementById("openBtn");
const continueBtn = document.getElementById("continueBtn");
const secretContinue =
document.getElementById("secretContinue");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const letterBtn =
document.getElementById("letterBtn");

const flash = document.getElementById("champagneFlash");

const particleContainer =
document.getElementById("particleContainer");

const goldDust =
document.getElementById("goldDust");

// ======================
// CURSOR
// ======================

if(cursor){

document.addEventListener("mousemove",(e)=>{

cursor.style.left = e.clientX + "px";
cursor.style.top = e.clientY + "px";

});

document
.querySelectorAll("button")
.forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

cursor.classList.add("active");

});

btn.addEventListener("mouseleave",()=>{

cursor.classList.remove("active");

});

});

}

// ======================
// GOLD DUST
// ======================

function createDust(){

const dust =
document.createElement("span");

dust.classList.add("gold-particle");

dust.style.left =
Math.random()*100 + "vw";

dust.style.top = "100vh";

const size =
1 + Math.random()*4;

dust.style.width =
size + "px";

dust.style.height =
size + "px";

dust.style.opacity =
0.3 + Math.random()*0.7;

const duration =
10 + Math.random()*18;

dust.style.animation =

`floatDust ${duration}s linear infinite,
 luxuryTwinkle 3s ease-in-out infinite`;

goldDust.appendChild(dust);

setTimeout(()=>{

dust.remove();

},duration*1000);

}

setInterval(createDust,180);

// ======================
// PAGE SYSTEM
// ======================

function showScreen(target){

screens.forEach(screen=>{

screen.classList.remove("active");

});

target.classList.add("active");

}

// ======================
// INTRO
// ======================

window.addEventListener("load",()=>{

setTimeout(()=>{

intro.classList.add("intro-hide");

setTimeout(()=>{

showScreen(page1);

},1200);

},2500);

});
// ======================
// CINEMATIC LETTER
// ======================

const letterLines =
document.querySelectorAll(
"#cinematicText .line"
);

function revealLetter(){

let delay = 0;

letterLines.forEach(line=>{

setTimeout(()=>{

line.classList.add("show");

},delay);

delay += 1800;

});

setTimeout(()=>{

continueBtn.classList.remove("hidden");

continueBtn.classList.add("card-enter");

},delay+500);

}

// ======================
// APPLE STYLE TRANSITION
// ======================

function transitionTo(current,next){

current.classList.add("exit");

setTimeout(()=>{

current.classList.remove(
"active",
"exit"
);

next.classList.add("active");

const card =

next.querySelector(".luxury-card") ||

next.querySelector(".invitation-paper");

if(card){

card.classList.add(
"card-enter"
);

setTimeout(()=>{

card.classList.remove(
"card-enter"
);

},1600);

}

},1400);

}

// ======================
// OPEN INVITATION
// ======================

if(openBtn){

openBtn.addEventListener(
"click",
()=>{

transitionTo(
page1,
page2
);

setTimeout(()=>{

revealLetter();

},1600);

}
);

}

// ======================
// CONTINUE
// ======================

if(continueBtn){

continueBtn.addEventListener(
"click",
()=>{

transitionTo(
page2,
page25
);

}
);

}

if(secretContinue){

secretContinue.addEventListener(
"click",
()=>{

transitionTo(
page25,
page3
);

}
);

}

// ======================
// BUTTON HOVER FX
// ======================

document
.querySelectorAll("button")
.forEach(btn=>{

btn.addEventListener(
"mouseenter",
()=>{

if(btn!==yesBtn){

btn.style.scale="1.02";

}

}
);

btn.addEventListener(
"mouseleave",
()=>{

if(btn!==yesBtn){

btn.style.scale="1";

}

}
);

});

// ======================
// PAGE3 ENTRANCE
// ======================

function activateQuestion(){

const card =
page3.querySelector(
".luxury-card"
);

if(card){

card.classList.add(
"card-enter"
);

setTimeout(()=>{

card.classList.remove(
"card-enter"
);

},1600);

}

}
// ======================
// YES / NO SYSTEM
// ======================

let noCounter = 0;
let yesScale = 1;

// ======================
// YES EVOLUTION
// ======================

function updateYesButton(){

yesScale += 0.08;

yesBtn.style.transform =
`scale(${yesScale})`;

yesBtn.classList.add("grow");

if(noCounter >= 2){

yesBtn.innerHTML =
"YES ❤️";

}

if(noCounter >= 4){

yesBtn.innerHTML =
"YESSS ❤️❤️";

}

if(noCounter >= 6){

yesBtn.innerHTML =
"ABSOLUTELY ❤️";

}

if(noCounter >= 8){

yesBtn.innerHTML =
"ONLY YES ❤️";

}

}

// ======================
// SMART NO BUTTON
// ======================

function moveNoButton(){

const area =
document.querySelector(
".button-area"
);

const areaRect =
area.getBoundingClientRect();

const btnRect =
noBtn.getBoundingClientRect();

const maxX =
areaRect.width -
btnRect.width;

const maxY =
140;

const x =
Math.random() * maxX;

const y =
(Math.random()*maxY)-70;

noBtn.style.position =
"absolute";

noBtn.style.left =
x + "px";

noBtn.style.top =
y + "px";

}

// ======================
// NO STATES
// ======================

function handleNoEscape(){

noCounter++;

updateYesButton();

// 1 → 6

if(noCounter <= 6){

moveNoButton();

return;

}

// 7

if(noCounter === 7){

noBtn.animate([

{
transform:"translateX(-3px)"
},

{
transform:"translateX(3px)"
},

{
transform:"translateX(-3px)"
},

{
transform:"translateX(3px)"
}

],{

duration:400

});

return;

}

// 8

if(noCounter === 8){

noBtn.classList.add(
"hidden-no"
);

return;

}

// 9

if(noCounter >= 9){

noBtn.style.display =
"none";

}

}

// ======================
// DESKTOP
// ======================

if(noBtn){

noBtn.addEventListener(
"mouseenter",
handleNoEscape
);

}

// ======================
// MOBILE
// ======================

if(noBtn){

noBtn.addEventListener(
"touchstart",
(e)=>{

e.preventDefault();

handleNoEscape();

}
);

}

// ======================
// CLICK NO
// ======================

if(noBtn){

noBtn.addEventListener(
"click",
(e)=>{

e.preventDefault();

handleNoEscape();

}
);

}

// ======================
// CHAMPAGNE FLASH
// ======================

function champagneFlash(){

flash.classList.add("show");

setTimeout(()=>{

flash.classList.remove(
"show"
);

},400);

}

// ======================
// SUCCESS TRANSITION
// ======================

function goToSuccess(){

champagneFlash();

setTimeout(()=>{

transitionTo(
page3,
page4
);

setTimeout(()=>{

startLuxuryParticles();

},1800);

},250);

}

// ======================
// YES CLICK
// ======================

if(yesBtn){

yesBtn.addEventListener(
"click",
()=>{

goToSuccess();

}
);

}

// ======================
// SUCCESS PARTICLES
// ======================

function startLuxuryParticles(){

for(let i=0;i<45;i++){

setTimeout(()=>{

createSparkle();

},i*100);

}

}

function createSparkle(){

const sparkle =
document.createElement("div");

sparkle.classList.add(
"sparkle"
);

const icons = [

"✦",
"✨",
"❤️"

];

sparkle.innerHTML =

icons[
Math.floor(
Math.random()*icons.length
)
];

sparkle.style.left =

Math.random()*100 + "vw";

sparkle.style.bottom =

"-30px";

sparkle.style.fontSize =

14 + Math.random()*20 + "px";

sparkle.style.animationDuration =

3 + Math.random()*2 + "s";

particleContainer.appendChild(
sparkle
);

setTimeout(()=>{

sparkle.remove();

},5000);

}

// ======================
// OPEN LETTER
// ======================

if(letterBtn){

letterBtn.addEventListener(

"click",

()=>{

transitionTo(
page4,
page5
);

}

);

}

// ======================
// COUNTDOWN
// ======================

function updateCountdown(){

const targetDate =
new Date(
"June 22, 2026 19:00:00"
).getTime();

const now =
new Date().getTime();

const distance =
targetDate - now;

if(distance < 0){

return;

}

const days =
Math.floor(
distance/(1000*60*60*24)
);

const hours =
Math.floor(
(distance%(1000*60*60*24))
/
(1000*60*60)
);

const minutes =
Math.floor(
(distance%(1000*60*60))
/
(1000*60)
);

const seconds =
Math.floor(
(distance%(1000*60))
/
1000
);

document.getElementById(
"days"
).innerHTML = days;

document.getElementById(
"hours"
).innerHTML = hours;

document.getElementById(
"minutes"
).innerHTML = minutes;

document.getElementById(
"seconds"
).innerHTML = seconds;

}

setInterval(
updateCountdown,
1000
);

updateCountdown();
// ======================
// PAGE5 → PAGE6
// ======================

const unlockPreviewBtn =
document.getElementById(
"unlockPreviewBtn"
);

if(unlockPreviewBtn){

unlockPreviewBtn.addEventListener(

"click",

()=>{

transitionTo(
page5,
page6
);

}

);

}