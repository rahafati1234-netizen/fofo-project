const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

resultContainer.style.display = "none";

noBtn.addEventListener("mouseenter", () => {
  const x = Math.floor(Math.random() * 250) - 125;
  const y = Math.floor(Math.random() * 250) - 125;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});

yesBtn.addEventListener("click", () => {

confetti({
particleCount:150,
spread:100,
origin:{y:0.6}
});  

  questionContainer.style.display = "none";
  resultContainer.style.display = "block";
});