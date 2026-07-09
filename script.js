// ==========================
// Konfigurasi
// ==========================
let current = 0;
let autoSlide;

// Ambil elemen
const slideContainer = document.getElementById("slideContainer");
const dotsContainer = document.getElementById("dots");

// ==========================
// Membuat seluruh slide
// ==========================
function createSlides() {

    slideContainer.innerHTML = "";
    dotsContainer.innerHTML = "";

    anggota.forEach((item, index) => {

        slideContainer.innerHTML += `
            <div class="slide ${index===0?'active':''}">
                <img src="${item.foto}" alt="${item.nama}">

                <div class="caption">

                    <h2>${item.nama}</h2>

                    <h3>${item.jabatan}</h3>
           

                </div>

            </div>
        `;

        dotsContainer.innerHTML += `
            <span class="dot ${index===0?'active':''}"
                  onclick="showSlide(${index})"></span>
        `;

    });

}

// ==========================
// Tampilkan slide
// ==========================
function showSlide(index){

    const slides=document.querySelectorAll(".slide");
    const dots=document.querySelectorAll(".dot");

    if(index>=slides.length) index=0;
    if(index<0) index=slides.length-1;

    current=index;

    slides.forEach(slide=>slide.classList.remove("active"));
    dots.forEach(dot=>dot.classList.remove("active"));

    slides[current].classList.add("active");
    dots[current].classList.add("active");

}

// ==========================
// Tombol Next
// ==========================
function nextSlide(){

    showSlide(current+1);

}

// ==========================
// Tombol Previous
// ==========================
function prevSlide(){

    showSlide(current-1);

}

// ==========================
// Auto Slide
// ==========================
function startAuto(){

    autoSlide=setInterval(()=>{

        nextSlide();

    },5000);

}

function stopAuto(){

    clearInterval(autoSlide);

}

// ==========================
// Event Button
// ==========================
document.querySelector(".next").addEventListener("click",nextSlide);

document.querySelector(".prev").addEventListener("click",prevSlide);

// ==========================
// Pause ketika mouse di atas
// ==========================
const carousel=document.querySelector(".carousel");

carousel.addEventListener("mouseenter",stopAuto);

carousel.addEventListener("mouseleave",startAuto);

// ==========================
// Jalankan
// ==========================
createSlides();

startAuto();