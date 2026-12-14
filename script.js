const greeting = document.getElementById('greeting');
const nameInput = document.getElementById('nameInput');
const greetBtn = document.getElementById('greetBtn');
const boxes = document.querySelectorAll('.box');

function greetUser() {
  const name = nameInput.value.trim();
  greeting.textContent = name ? 'Hello, ' + name : 'Hello';
}
greetBtn.addEventListener('click', greetUser);
nameInput.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') greetUser();
});

boxes.forEach(function (box) {
  box.addEventListener('click', function () {
    const colour = box.dataset.color;          
    const isFilled = box.classList.contains('filled');
    box.style.backgroundColor = isFilled ? '' : colour;  
    box.classList.toggle('filled');
  });
});
