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
let durationTime = document.querySelector('.duration')
let currentTime = document.querySelector('.current')
let backward = document.querySelector('#backward')
let next = document.querySelector('#next')
let repeat = document.querySelector('#repeat')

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

const getSurahInfo = async (num,role,progress) =>{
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

  if(progress !== 0){
    surahAudio.currentTime = progress
  }
  suraNumber = num
  let jsonData = {
    surah: num,
    progress: progress || 0
  }
  localStorage.setItem('surah',JSON.stringify(jsonData))
}

getSurahInfo(suraNumber,false,0)

let localData = JSON.parse(localStorage.getItem('surah'))
if(localData){
  suraNumber = localData.surah
  getSurahInfo(suraNumber,false,localData.progress)
}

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
    getSurahInfo(id,true,0)
    listBtn.click()
  }
})

surahAudio.addEventListener('timeupdate', () => {
  let current = surahAudio.currentTime
  let duration = surahAudio.duration
  let progressWidth = current / duration * 100
  progressBar.style.width = `${progressWidth}%`

  surahAudio.addEventListener('loadeddata', () => {
    let audioDuration = surahAudio.duration
    let totalMin = Math.floor((audioDuration / 60) % 60)
    let totalSec = Math.floor(audioDuration % 60)
    let totalHour = Math.floor(audioDuration / 60 /60)

    if (totalMin < 10) {
      totalMin = `0${totalMin}`
    }

    if (totalSec < 10) {
      totalSec = `0${totalSec}`
    }

    durationTime.innerHTML = `${totalHour == 0 ? '' : `${totalHour}:`}${totalMin}:${totalSec}`
  })

  let currentMin = Math.floor((current / 60) % 60)
  let currentSec = Math.floor(current % 60)
  let currentHour = Math.floor(current / 60 /60)

  if (currentMin < 10) {
    currentMin = `0${currentMin}`
  }

  if (currentSec < 10) {
    currentSec = `0${currentSec}`
  }

  currentTime.innerHTML = `${currentHour == 0 ? '' : `${currentHour}:`}${currentMin}:${currentSec}`

    let jsonData = {
    surah: suraNumber,
    progress: current
  }
  localStorage.setItem('surah',JSON.stringify(jsonData))
})

progressArea.addEventListener('click', (e) => {
  let duration = surahAudio.duration
  let progressWidth = progressArea.clientWidth
  let clickedOffsetX = e.offsetX
  let newTime = (clickedOffsetX / progressWidth) * duration

  surahAudio.currentTime = newTime
  play()
})

backward.addEventListener('click', () => {
  if(suraNumber !== 1){
    suraNumber--
    getSurahInfo(suraNumber,true,0)
  }
})

next.addEventListener('click', () => {
  if(suraNumber !== 114){
    suraNumber++
    getSurahInfo(suraNumber,true,0)
  }
})

repeat.addEventListener('click', () => {
  if(repeat.classList[1] === 'fa-redo'){
    repeat.classList = 'fas fa-sync'
  }else{
    repeat.classList = 'fas fa-redo'
  }
})

surahAudio.addEventListener('ended', () => {
   if(repeat.classList[1] === 'fa-redo'){
    next.click()
  }else{
    getSurahInfo(suraNumber,true,0)
  }
})