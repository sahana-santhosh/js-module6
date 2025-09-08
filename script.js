// Get elements
const nameInput = document.getElementById('name');
const greetBtn = document.getElementById('greetBtn');
const clearBtn = document.getElementById('clearBtn');
const message = document.getElementById('message');

const bgRed = document.getElementById('bgRed');
const bgGreen = document.getElementById('bgGreen');
const bgRandom = document.getElementById('bgRandom');

const countInput = document.getElementById('count');
const printBtn = document.getElementById('printBtn');
const numberList = document.getElementById('numberList');

const toggleInfo = document.getElementById('toggleInfo');
const info = document.getElementById('info');

const title = document.getElementById('title');

// Functions
function greetUser() {
  const name = nameInput.value.trim();
  if (name === '') {
    message.innerText = 'Please type your name first.';
    message.style.color = 'crimson';
    return;
  }
  message.style.color = '';
  message.innerText = `Hello, ${name}! 👋 Nice to meet you.`;
  console.log('Greeted', name);
}

function clearAll() {
  nameInput.value = '';
  message.innerText = '';
  document.body.style.backgroundColor = '';
  numberList.innerHTML = '';
}

function setBackground(color) {
  document.body.style.backgroundColor = color;
}

function randomColor() {
  const hue = Math.floor(Math.random() * 360);
  return `hsl(${hue}, 70%, 85%)`;
}

function printNumbers() {
  numberList.innerHTML = '';
  const n = parseInt(countInput.value, 10);
  if (isNaN(n) || n < 1) {
    alert('Please enter a positive number.');
    return;
  }
  for (let i = 1; i <= n; i++) {
    const li = document.createElement('li');
    li.innerText = `Number ${i}`;
    numberList.appendChild(li);
  }
}

// Events
greetBtn.addEventListener('click', greetUser);
clearBtn.addEventListener('click', clearAll);

bgRed.addEventListener('click', () => setBackground('#ffecec'));
bgGreen.addEventListener('click', () => setBackground('#ecfff0'));
bgRandom.addEventListener('click', () => setBackground(randomColor()));

printBtn.addEventListener('click', printNumbers);

toggleInfo.addEventListener('click', () => {
  info.classList.toggle('hidden');
  toggleInfo.innerText = info.classList.contains('hidden') ? 'Show info' : 'Hide info';
});

// Extra: hover on title changes color (demonstrates mouseover / mouseout)
title.addEventListener('mouseover', () => {
  title.style.color = 'teal';
});
title.addEventListener('mouseout', () => {
  title.style.color = '';
});
