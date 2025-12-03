'use strict';

const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const operation = document.getElementById('operation');
const button = document.getElementById('start');
const result = document.getElementById('result');

button.addEventListener('click', () => {
  const a = Number(num1.value);
  const b = Number(num2.value);

  let answer = '';

  switch (operation.value) {
    case 'add':
      answer = a + b;
      break;
    case 'sub':
      answer = a - b;
      break;
    case 'multi':
      answer = a * b;
      break;
    case 'div':
      answer = b === 0 ? 'Cannot divide by zero' : a / b;
      break;
    default:
      answer = 'Invalid operation';
  }
  result.textContent = `Result: ${answer}`;
});