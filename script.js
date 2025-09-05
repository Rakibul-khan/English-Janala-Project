let loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => levelLessons(data.data));
};

let removeActive = () => {
  let lessonBtn = document.querySelectorAll(".class-btn");
  lessonBtn.forEach((btn) => btn.classList.remove("active"));
};

let loadLevelWord = (id) => {
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      clickBtn.classList.add("active");
      displayLevelWord(data.data);
    });
};

let displayLevelWord = (words) => {
  let wordsContainer = document.getElementById("words-container");
  wordsContainer.innerHTML = "";
  if (words.length == 0) {
    wordsContainer.innerHTML = `<div class="col-span-full text-center">
          <img class="mx-auto" src="./assets/alert-error.png" alt="" />
          <h1 class="font-medium text-lg">
            এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
          </h1>
          <h1 class="font-bold text-2xl">নেক্সট Lesson এ যান</h1>
        </div>`;
  }

  for (let word of words) {
    let createDiv = document.createElement("div");
    createDiv.innerHTML = ` <div class="bg-white p-4 space-y-3 rounded-lg mb-3">
          <h2 class="font-bold text-xl text-center">${word.word}</h2>
          <p class="text-sm text-center">Meaning /Pronunciation</p>
          <h2 class="font-semibold text-lg font-bangla text-center">
            ${word.meaning}"/ ${word.pronunciation}"
          </h2>
          <div class="flex justify-between">
            <button class="bg-[#e9f4ff] p-3 rounded-lg">
              <i class="fa-solid fa-circle-info"></i>
            </button>
            <button class=bg-[#e9f4ff] p-3 rounded-lg">
              <i class="fa-solid fa-volume-high"></i>
            </button>
          </div>
        </div>`;

    wordsContainer.appendChild(createDiv);
  }
};

let levelLessons = (lessons) => {
  let levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  for (let lesson of lessons) {
    let btnDiv = document.createElement("div");
    btnDiv.innerHTML = `  <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline class-btn">
          <img src="./assets/fa-book-open.png" alt="" />Lesson - ${lesson.level_no}
        </button>`;
    levelContainer.appendChild(btnDiv);
  }
};

loadLessons();
