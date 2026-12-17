const hits = document.getElementById('dead');
const misses = document.getElementById('lost');

function getHole(index) {
  return document.getElementById('hole' + index);
}

function finishRound(message) {
  window.alert(message);
  hits.textContent = '0';
  misses.textContent = '0';
}

function handleClick(event) {
  const hasMole = event.currentTarget.classList.contains('hole_has-mole');
  const counter = hasMole ? hits : misses;
  counter.textContent = Number(counter.textContent) + 1;

  if (Number(hits.textContent) === 10) {
    finishRound('Победа!');
  } else if (Number(misses.textContent) === 5) {
    finishRound('Вы проиграли!');
  }
}

for (let index = 1; index <= 9; index++) {
  getHole(index).addEventListener('click', handleClick);
}
