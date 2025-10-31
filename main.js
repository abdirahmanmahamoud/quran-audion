let listBtn = document.querySelector("#listBtn");
let surahModal = document.querySelector(".surah-modal");
let close = document.querySelector("#close");
let ul = document.querySelector("ul");
let suraName = document.querySelector('.sura')
let nameAudio = document.querySelector('.name')
let surahAudio = document.querySelector('#surahAudio')

let suraNumber = 1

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

const getSurahInfo = async (num) =>{
 const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}`);
  const data = await res.json(); 
  
  suraName.innerHTML = data.data.englishName
  nameAudio.innerHTML = 'Ali Jaber'

  let number = ''

  if(num < 10){
    number = `00${num}`
  }else if(num < 100){
    number = `0${num}`
  }else{
    number = num
  }

  surahAudio.src = `https://server11.mp3quran.net/a_jbr/${number}.mp3`
}

getSurahInfo(suraNumber)