let step = 0;
const text = document.getElementById("text");
const buttons = document.getElementById("buttons");
const music = document.getElementById("music");
const body = document.body;

function nextStep() {
  step++;

  switch(step) {

    case 1:
      text.innerText = "I tried to make something special for you because you are special to me! 💖";
      buttons.innerHTML = `<button onclick="nextStep()">Next</button>`;
      break;

    case 2:
      text.innerText = "Do you wanna see what I made??😏";
      buttons.innerHTML = `
        <button class="yes" onclick="nextStep()">Yes</button>
        <button class="no" onclick="alert('No is not an option 😒')">No</button>
      `;
      break;

    case 3:
      text.innerText = "Have a look at it,Madam Ji😌";
      buttons.innerHTML = `<button onclick="nextStep()">Start</button>`;
      break;

    case 4:
      text.innerText = "Lights On 💡";
      body.classList.add("dark");
      buttons.innerHTML = `<button class="big-btn" onclick="nextStep()">Continue</button>`;
      break;

    case 5:
  text.innerText = "Play Music 🎵";
  music.play().catch(() => {});
  buttons.innerHTML = `<button class="big-btn" onclick="nextStep()">Next</button>`;
  break;


    case 6:
      text.innerText = "Let's Decorate🎀";
      buttons.innerHTML = `<button class="big-btn" onclick="nextStep()">Decorate</button>`;
      break;

    case 7:
      text.innerHTML = "<span style='color:#ff4b6e;'>🎉Happy Birthday Ahona🎉</span>";
      buttons.innerHTML = `<button class="big-btn" onclick="nextStep()">Fly Balloons</button>`;
      break;

    case 8:
      text.innerText = "🎈 Balloons are flying!";
      createBalloons();
      buttons.innerHTML = `<button class="big-btn" onclick="nextStep()">Cut Cake</button>`;
      break;

    case 9:
      text.innerText = "🎂Let's cut the cake Madam Ji";
      buttons.innerHTML = `<button class="big-btn" onclick="nextStep()">Final Message</button>`;
      break;

    case 10:
      text.innerHTML = "I have a message for you❤️<br>You're really special to me, Ahona💖<br>Please Give Me A Chance🙏🥺";
      buttons.innerHTML = `<img src="pic1.jpg"><img src="pic2.jpg"><img src="pic3.jpg">`;
      break;
  }
}

function createBalloons() {
  for (let i = 0; i < 10; i++) {
    let balloon = document.createElement("div");
    balloon.style.width = "20px";
    balloon.style.height = "30px";
    balloon.style.background = ["red","blue","green"][i%3];
    balloon.style.position = "absolute";
    balloon.style.bottom = "0";
    balloon.style.left = Math.random() * 100 + "%";
    balloon.style.borderRadius = "50%";
    document.body.appendChild(balloon);

    let rise = setInterval(() => {
      balloon.style.bottom = parseInt(balloon.style.bottom) + 5 + "px";
    }, 50);
  }
}

// start first step
buttons.innerHTML = `<button onclick="nextStep()">Start</button>`;
