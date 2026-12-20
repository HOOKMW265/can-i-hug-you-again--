const surpriseBtn = document.getElementById('surpriseBtn');
const answer = document.getElementById('answer');
surpriseBtn.addEventListener('click', () => {
  answer.textContent = 'If your answer is yes, I am already smiling. If not, I still hope this little page made you smile. You are special. ❤️';
  surpriseBtn.textContent = 'A hug, whenever you want ♥';
  surpriseBtn.disabled = true;
});
