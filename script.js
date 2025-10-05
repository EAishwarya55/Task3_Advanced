// Carousel
let index = 0;
const images = document.querySelectorAll(".carousel-images img");

document.querySelector(".next").addEventListener("click", () => {
  images[index].classList.remove("active");
  index = (index + 1) % images.length;
  images[index].classList.add("active");
});

document.querySelector(".prev").addEventListener("click", () => {
  images[index].classList.remove("active");
  index = (index - 1 + images.length) % images.length;
  images[index].classList.add("active");
});

// Quiz
const questions = [
  { q: "HTML stands for?", options: ["Hyper Text Markup Language", "High Text Markup Language", "Home Tool Markup Language"], answer: 0 },
  { q: "CSS is used for?", options: ["Styling", "Logic", "Database"], answer: 0 },
  { q: "JavaScript is a?", options: ["Programming Language", "Markup Language", "Database"], answer: 0 }
];

let current = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").innerText = questions[current].q;
  let optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";
  questions[current].options.forEach((opt, i) => {
    let btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () => {
      if (i === questions[current].answer) score++;
      nextQuestion();
    };
    optionsDiv.appendChild(btn);
  });
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    document.getElementById("quiz").style.display = "none";
    document.getElementById("score").innerText = "Your Score: " + score + "/" + questions.length;
  }
}

loadQuestion();

// API Fetch (Joke)
async function getJoke() {
  try {
    let response = await fetch("https://v2.jokeapi.dev/joke/Any?type=single");
    let data = await response.json();
    document.getElementById("joke").innerText = data.joke;
  } catch (error) {
    document.getElementById("joke").innerText = "Failed to fetch joke!";
  }
}
