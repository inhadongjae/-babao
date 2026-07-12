const quotes = [
  "검도는 예로 시작해서 예로 끝난다.",
  "머리, 손목, 허리, 찌르기는 검도의 4대 격자부위이다.",
  "검도는 9급부터 시작해서 8단까지 올라간다.",
  "6단 이상은 연사, 7단 이상은 교사, 8단 이상은 범사라고 부른다.",
  "검도 단체전은 선봉, 차봉, 중견, 부장, 주장 5명이 출전한다.",
  "멘, 코테, 도, 츠키는 각각 머리, 손목, 허리, 찌르기를 뜻하는 일본식 용어이다.",
  "검도는 한국에서는 kumdo, 일본에서는 kendo라고 부른다."
];

const quoteText = document.getElementById("quote-text");
const nextBtn = document.getElementById("next-btn");

let lastIndex = -1;

function typeText(text) {
  quoteText.textContent = "";
  let i = 0;

  function addLetter() {
    if (i < text.length) {
      quoteText.textContent += text[i];
      i = i + 1;
      setTimeout(addLetter, 80);
    }
  }

  addLetter();
}

function showRandomQuote() {
  let randomIndex = Math.floor(Math.random() * quotes.length);

  while (randomIndex === lastIndex && quotes.length > 1) {
    randomIndex = Math.floor(Math.random() * quotes.length);
  }

  lastIndex = randomIndex;
  typeText(quotes[randomIndex]);
}

nextBtn.addEventListener("click", showRandomQuote);

showRandomQuote();