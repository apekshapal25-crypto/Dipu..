const message = `Happy Best Friend Day Mine Dipu 💛

Honestly bolu toh mujhe samajh nahi aata kaise express karu...

Aap meri life ke un logon me se hai jinke saath sab kuch effortless lagta hai.

Na koi fake vibe, na koi formality… bas real.

Dipu, toh Aap important ho 🙂  

Bas aise hi rehna — same vibe, same attitude 😌

Ma bhi smjata hu tumhre boards h🙂 aur Aap paado bhi achhe se 
aur humesha khuss rho☺️☺️ plus effort Aap dete hu ho chahe thode 
sii hi ho mere liye voh bohut hotte h plus one thing aur..❤️‍🩹

Me usko hi apna gussa dikhta hu jisko apna maanata hu 
really u are so special person in my life..😉🧿

Ho toh tum bhi shatan harkate bohut sii krte ho ydd h voh din jb tumse 
mene gurudarskhna maagi thi tumne kya beka tha but usko choro...🥲😁!!
vese yeh toh h mushe tumse bss ekk hi chijj chaiye bus tumko khone
ka drr khtm ho jye aab tum hi btao kaise hoga.🙇?..🥺🥺🫀
[10:12 PM, 6/7/2026] Broo 🤗🤌👥: baaki ka Aapke paas toh hkk h mere ko chillane ka jata skte ho....😽😽
really mushe toh achha lgta koi mere koi possivenes show kre..😸😸

🥺🥺bura bhi lgta h jb aap kissi aur se attached ho jao toh..
simple h paddo aur khuss rho baaki ka m hu hi edar manane ke liye Aapke..🤞🤌💌

plus jaise bhi ho aap achhe ho bohut so I.....😉😁❤️‍🩹

chl aab pdd kr le.....haap at last happy best friendship day my mittr dipuu...❤️‍🩹🤞💛`;

let i = 0;
function typeWriter() {
  const textElement = document.getElementById("text");
  if (i < message.length) {
    textElement.innerHTML += message.charAt(i);
    i++;
    setTimeout(typeWriter, 30);
  }
}

typeWriter();

// function playSong() {
//   document.getElementById("player").innerHTML = `
//     <iframe width="320" height="200"
//       src="https://www.youtube.com/embed?listType=search&list=Halki%20Halki%20Si%20Barsaat%20Aa%20Gayi%20song"
//       allow="autoplay; encrypted-media"
//       allowfullscreen>
//     </iframe>
//   `;
// }

function playMusic() {
  const music = document.getElementById("music");
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
}

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💛";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 10 + 15 + "px";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(createHeart, 500);

// document.getElementById("playSongButton").addEventListener("click", playSong);
document.getElementById("playMusicButton").addEventListener("click", playMusic);