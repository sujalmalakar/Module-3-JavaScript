'use strict';

const input = document.getElementById('calculation');
const button = document.getElementById('start');
const result = document.getElementById('result');

button.addEventListener('click', () => {
  const text = input.value.replace(/\s+/g, '');
  let answer = '';

  if (text.includes('+')) {
    const parts = text.split('+');
    answer = Number(parts[0]) + Number(parts[1]);
  } else if (text.includes('-')) {
    const parts = text.split('-');
    answer = Number(parts[0]) - Number(parts[1]);
  } else if (text.includes('*')) {
    const parts = text.split('*');
    answer = Number(parts[0]) * Number(parts[1]);
  } else if (text.includes('/')) {
    const parts = text.split('/');
    const b = Number(parts[1]);
    answer = b === 0 ? 'Cannot divide by zero' : Number(parts[0]) / b;
  } else {
    answer = 'Invalid input';
  }

  result.textContent = `Result: ${answer}`;
});