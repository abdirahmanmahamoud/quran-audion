let listBtn = document.querySelector("#listBtn");
let surahModal = document.querySelector(".surah-modal");
let close = document.querySelector("#close");
let ul = document.querySelector("ul");
let suraName = document.querySelector('.sura')
let nameAudio = document.querySelector('.name')
let surahAudio = document.querySelector('#surahAudio')
let playBtn = document.querySelector('.play-puse')
let container = document.querySelector('.container')
let progressBar = document.querySelector('.progress-bar')
let progressArea = document.querySelector('.progress-area')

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

const getSurahInfo = async (num,role) =>{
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

  if(role){
    play()
  }
}

getSurahInfo(suraNumber,false)

playBtn.addEventListener('click', () => {
  let isPlaying = container.classList.contains('play')
  isPlaying ? pause() : play()
})

const play = () =>{
  container.classList.add('play')
  playBtn.querySelector('i').classList = 'fas fa-pause'
  surahAudio.play()
}

const pause = () => {
  container.classList.remove('play')
  playBtn.querySelector('i').classList = 'fas fa-play'
  surahAudio.pause()
}

ul.addEventListener('click', (e) =>{
  if(e.target.classList.contains('surah')){
    let id =e.target.parentElement.children[1].innerText
    getSurahInfo(id,true)
    listBtn.click()
  }
})

surahAudio.addEventListener('timeupdate', () => {
  let current = surahAudio.currentTime
  let duration = surahAudio.duration
  let progressWidth = current / duration * 100
  progressBar.style.width = `${progressWidth}%`
})

progressArea.addEventListener('click', (e) => {
  let duration = surahAudio.duration
  let progressWidth = progressArea.clientWidth
  let clickedOffsetX = e.offsetX
  let newTime = (clickedOffsetX / progressWidth) * duration

  surahAudio.currentTime = newTime
  play()
})