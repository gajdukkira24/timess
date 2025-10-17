
//  Завдання 1 
function startTimer1() {
  let totalMinutes = 60; 
  const display = document.getElementById('timer1');
  const alertBox = document.getElementById('alert1');

  const timer = setInterval(() => {
    totalMinutes--;
    const mins = String(totalMinutes).padStart(2, '0');
    display.textContent = `00:${mins}`;

    if (totalMinutes === 30) {
      alertBox.textContent = " Залишилось менше половини часу!";
      alert("Залишилось менше половини часу!");
    }

    if (totalMinutes <= 0) {
      clearInterval(timer);
      alertBox.textContent = " Час вийшов!";
    }
  }, 60000); 
}

// === Завдання 2 ===
function startTimer2() {
  let totalMs = 30000; 
  const display = document.getElementById('timer2');
  const animationBox = document.getElementById('animationBox');
  const startBtn = document.getElementById('startBtn');

  startBtn.disabled = true;
  animationBox.innerHTML = '';

  const timer = setInterval(() => {
    totalMs--;

    
    const seconds = (totalMs / 1000).toFixed(3);
    display.textContent = seconds;

   
    if (Math.floor(totalMs / 1000) === 10) {
      if (!animationBox.querySelector('.animate')) {
        const anim = document.createElement('div');
        anim.classList.add('animate');
        animationBox.appendChild(anim);
      }
    }

 
    if (totalMs <= 0) {
      clearInterval(timer);
      display.textContent = '0.000';
      animationBox.innerHTML = '';
      startBtn.disabled = false;
      alert(" Таймер завершено! Можна запускати знову.");
    }
  }, 1); 
}