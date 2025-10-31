let listBtn = document.querySelector("#listBtn");
let surahModal = document.querySelector(".surah-modal");
let close = document.querySelector("#close");
let ul = document.querySelector("ul");

listBtn.addEventListener("click", () => {
  surahModal.classList.toggle("active");
});

close.addEventListener("click", () => {
  listBtn.click();
});

const getAllSurah = async () => {
  const res = await fetch("https://api.alquran.cloud/v1/surah");
  const data = await res.json();

  let html = "";

  data.data.forEach((surah) => {
    html += `
       <li>
            <div class="row">
                <span class="surah">${surah.number}. ${surah.englishName}</span>
              <p class="nome">${surah.number}</p>
            </div>
          </li>
    `;
  });

  ul.innerHTML = html;
};

getAllSurah();