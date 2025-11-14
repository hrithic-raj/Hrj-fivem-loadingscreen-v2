// script/main.js
console.log("[DEBUG] main.js LOADED");
window.addEventListener("DOMContentLoaded", function () {
    console.log("[DEBUG] DOM LOADED → initBackground()");
    initBackground();
});
// CONFIG RECEIVED FROM LUA
let BackgroundConfig = {
    video: false,
    images: [
        "img/bg/bg1.jpg",
        "img/bg/bg2.jpg",
        "img/bg/bg3.jpg",
        "img/bg/bg4.jpg",
        "img/bg/bg5.jpg"
    ],
    slideTime: 5000
};


function initBackground() {
    console.log("[DEBUG] initBackground() called");
    console.log("[DEBUG] BackgroundConfig:", BackgroundConfig);
    
    const videoBg = document.getElementById("video-background");
    const slideshow = document.getElementById("slideshow-container");
    
    console.log("[DEBUG] slideshow element =", slideshow);
    console.log("[DEBUG] video element =", videoBg);
    
    if (BackgroundConfig.video === true) {
        // Enable video background
        videoBg.classList.remove("hidden");
        slideshow.classList.add("hidden");
    } else {
        // Enable slideshow
        videoBg.classList.add("hidden");
        slideshow.classList.remove("hidden");
        startSlideshow();
    }
}


let slideIndex = 0;

function startSlideshow() {
    const slideshow = document.getElementById("slideshow-container");
    console.log("[DEBUG] startSlideshow() called");
    console.log("[DEBUG] Images array:", BackgroundConfig.images);
    // Generate image elements from config
    slideshow.innerHTML = "";
    BackgroundConfig.images.forEach((img, i) => {
        let div = document.createElement("div");
        div.classList.add("slide");
        div.style.backgroundImage = `url(${img})`;
        if (i === 0) div.classList.add("show");
        slideshow.appendChild(div);
    });
    
    const slides = document.querySelectorAll(".slide");
    
    setInterval(() => {
        slides[slideIndex].classList.remove("show");
        slideIndex = (slideIndex + 1) % slides.length;
        slides[slideIndex].classList.add("show");
    }, BackgroundConfig.slideTime);
}



// Function for getting random number between 1 and 3 for song choose
function getRandomSongNumber() {
    return random = Math.floor(Math.random() * 3) + 1;
  }
// Function for getting random number between 1 and 3 for song choose

// Function for setting a random song
  function setNewSong() {
  if (random == 1) {
    document.getElementById("loading").src = "song/song1.mp3";
    songname.innerHTML = "Asketa & Natan Chaim - More [NCS Release]";
  }
  else if (random == 2) {
    document.getElementById("loading").src = "song/song2.mp3";
    songname.innerHTML = "Akacia - Electric [NCS Release]";
  }
  else if (random == 3) {
    document.getElementById("loading").src = "song/song3.mp3";
    songname.innerHTML = "Wiguez & Vizzen - Running Wild [NCS Release]";
  }

  }
// Function for setting a random song

// Function for random song select on page loaded
document.addEventListener("DOMContentLoaded", function () {
    // Volání funkcí pro výběr a nastavení náhodné písně
    var random = getRandomSongNumber();
    setNewSong(random);
  });
// Function for random song select page loaded

// Function for lower or higher up sound in background, its working function in script but its not noted in text//
var play = false;
var vid = document.getElementById("loading");
vid.volume = 0.2;
window.addEventListener('keyup', function(e) {
    if (e.which == 38) { // ArrowDOWN
        vid.volume = Math.min(vid.volume + 0.025, 1);
    } else if (e.which == 40) { // ArrowUP
        vid.volume = Math.max(vid.volume - 0.025, 0);
    };
});
// Function for lower or higher up sound in background, its working function in script but its not noted in text//

var mutetext = document.getElementById("text");
var songname = document.getElementById("songname");

window.addEventListener("keyup", function(event) {
    if (event.which == 37) { // ArrowLEFT
        if (document.getElementById("loading").src.endsWith("song2.mp3")) {
            document.getElementById("loading").src = "song/song1.mp3";
            songname.innerHTML = "Asketa & Natan Chaim - More [NCS Release]";

        } else if (document.getElementById("loading").src.endsWith("song1.mp3")) {
            document.getElementById("loading").src = "song/song3.mp3";
            songname.innerHTML = "Wiguez & Vizzen Ft. Maestro Chives - Running Wild (EH!DE Remix) [NCS Release]";

        } else if (document.getElementById("loading").src.endsWith("song3.mp3")) {
            document.getElementById("loading").src = "song/song2.mp3";
            songname.innerHTML = "Akacia - Electric [NCS Release]";
        }
        document.getElementById("loading").play();
        mutetext.innerHTML = "MUTE";
    }

    if (event.which == 39) { // ArrowRIGHT
        if (document.getElementById("loading").src.endsWith("song2.mp3")) {
            document.getElementById("loading").src = "song/song3.mp3";
            songname.innerHTML = "Wiguez & Vizzen Ft. Maestro Chives - Running Wild (EH!DE Remix) [NCS Release]";

        } else if (document.getElementById("loading").src.endsWith("song3.mp3")) {
            document.getElementById("loading").src = "song/song1.mp3";
            songname.innerHTML = "Asketa & Natan Chaim - More [NCS Release]";
            
        } else if (document.getElementById("loading").src.endsWith("song1.mp3")) {
            document.getElementById("loading").src = "song/song2.mp3";
            songname.innerHTML = "Akacia - Electric [NCS Release]";

        }
        document.getElementById("loading").play();
        mutetext.innerHTML = "MUTE";
    }
    
});


// Function for pause and play music in background//
var audio = document.querySelector('audio');

if (audio) {

    window.addEventListener('keydown', function(event) {

        var key = event.which || event.keyCode;
        var x = document.getElementById("text").innerText;
        var y = document.getElementById("text");

        if (key === 32 && x == "MUTE") { // spacebar

            event.preventDefault();

            audio.paused ? audio.play() : audio.pause();
            y.innerHTML = "UNMUTE";

        } else if (key === 32 && x == "UNMUTE") {

            event.preventDefault();

            audio.paused ? audio.play() : audio.pause();
            y.innerHTML = "MUTE";
        }
    });
}
// Function for pause and play music in background//

//SHADED-TEXT - Function for switching words in loading animation

var shadedText = document.querySelector('.shaded-text');
var texts = ["JOINING SERVER", "PREPARING ASSETS", "ESTABLISHING CONNECTION"];
var currentText = 0;

setInterval(function() {
currentText = (currentText + 1) % texts.length;
shadedText.classList.remove('fade-out');
void shadedText.offsetWidth;
shadedText.classList.add('fade-out');
setTimeout(function() {
shadedText.textContent = texts[currentText];
}, 1000);
}, 4000);
//SHADED-TEXT - Function for switching words in loading animation

//PLACEHOLDER - Function for getting handoverdata from lua script
window.addEventListener('DOMContentLoaded', () => {
  // a thing to note is the use of innerText, not innerHTML: names are user input and could contain bad HTML!
  document.querySelector('#namePlaceholder > span').innerText = window.nuiHandoverData.name;
});
//PLACEHOLDER - Function for getting handoverdata from lua scrip

//RANDOMPHRASES - Phrases generated after your steamname
(function welcometext() {
    var welcomes = ['Begin your exciting new adventure.', 'Discover the wonders of your new city.', 'Open the door to a brand-new chapter.', 'Step into a world of new possibilities.', 'Embrace your fresh beginning.', ];
    var randomWelcome = Math.floor(Math.random() * welcomes.length);
    document.getElementById('welcomeDisplay').innerHTML = welcomes[randomWelcome];
  })();
//RANDOMPHRASES - Phrases generated after your steamname
  


// OPEN IMAGE MODAL
function openImage(src) {
    const modal = document.getElementById("image-modal");
    const img = document.getElementById("modal-img");

    img.src = src;
    modal.classList.remove("hidden");
}

// CLOSE MODAL
function closeImage() {
    document.getElementById("image-modal").classList.add("hidden");
}

// CLOSE WHEN CLICKING OUTSIDE THE IMAGE
document.getElementById("image-modal").addEventListener("click", function (event) {
    const modalImage = document.getElementById("modal-img");

    // If user clicks anything EXCEPT the image, close modal
    if (event.target !== modalImage) {
        closeImage();
    }
});

/* ============================
      RANDOM GALLERY BUILDER
   ============================ */

document.addEventListener("DOMContentLoaded", function () {
    const track = document.getElementById("gallery-track");

    if (!track) {
        console.error("Gallery track not found!");
        return;
    }

    let photos = [];
    for (let i = 1; i <= 20; i++) {
        photos.push(`img/gallery/photo${i}`);
    }

    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    let randomized = shuffle(photos);

    // Detect JPG or PNG
    function createSmartImage(basePath) {
        return new Promise((resolve) => {
            let img = new Image();

            img.onload = () => resolve(basePath + ".jpg");
            img.onerror = () => resolve(basePath + ".png");

            img.src = basePath + ".jpg";
        });
    }

    async function buildGallery() {
        let finalList = [];

        for (let base of randomized) {
            let correctPath = await createSmartImage(base);
            finalList.push(correctPath);
        }

        // CREATE ONCE
        finalList.forEach(src => createImg(src, track));

        // DUPLICATE FOR INFINITE LOOP
        finalList.forEach(src => createImg(src, track));
    }

    function createImg(src, parent) {
        let img = document.createElement("img");
        img.src = src;
        img.className = "gallery-img";

        // Prevent click while dragging
        img.addEventListener("click", function (event) {
            if (isDragging || didDrag) {
                event.stopPropagation();
                return;
            }
            openImage(src);
        });

        parent.appendChild(img);
    }

    buildGallery();
});



/* ============================
       MOMENTUM DRAGGING
   ============================ */

let slider = document.querySelector(".gallery-slider");
let trackEl = document.getElementById("gallery-track");

let isDragging = false;
let didDrag = false;
let dragStartX = 0;
let startX = 0;
let currentX = 0;
let lastX = 0;
let velocity = 0;
let momentumID = null;

let autoSlideSpeed = 0.3; 
let autoSliding = true;

function autoSlideLoop() {
    if (!isDragging && Math.abs(velocity) < 0.2 && autoSliding) {

        slider.scrollLeft += autoSlideSpeed;

        if (slider.scrollLeft >= trackEl.scrollWidth / 2) {
            slider.scrollLeft = 0;
        }
    }

    requestAnimationFrame(autoSlideLoop);
}

autoSlideLoop();


// Pause the auto-loop animation
// function pauseAutoScroll() {
//     trackEl.style.animationPlayState = "paused";
// }

// Resume auto loop WHEN velocity becomes low
// function resumeAutoScroll() {
//     if (Math.abs(velocity) < 0.2) {
//         trackEl.style.animationPlayState = "running";
//     }
// }

// function resumeAutoScroll() {
//     if (Math.abs(velocity) < 0.2) {

//         // Reset animation so it can restart properly
//         trackEl.style.animation = "none";
//         void trackEl.offsetWidth; // force reflow
//         trackEl.style.animation = ""; // restore original animation

//         trackEl.style.animationPlayState = "running";
//     }
// }

function pauseAutoScroll() {
    autoSliding = false;
}

function resumeAutoScroll() {
    autoSliding = true;
}

// MOUSE DOWN
slider.addEventListener("mousedown", (e) => {
    isDragging = true;
    didDrag = false;
    dragStartX = e.clientX;

    pauseAutoScroll();
    cancelAnimationFrame(momentumID);

    startX = e.clientX;
    lastX = startX;
});

// MOUSE MOVE
slider.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    const moved = Math.abs(e.clientX - dragStartX);
    if (moved > 5) didDrag = true;

    currentX = e.clientX;
    let delta = currentX - lastX;

    slider.scrollLeft -= delta * 1.3;
    velocity = delta;

    lastX = currentX;
});

// MOUSE UP
slider.addEventListener("mouseup", () => {
    isDragging = false;
    applyMomentum();
});

// LEAVE AREA
slider.addEventListener("mouseleave", () => {
    if (isDragging) {
        isDragging = false;
        applyMomentum();
    }
});

// MOMENTUM PHYSICS
function applyMomentum() {
    cancelAnimationFrame(momentumID);

    function momentum() {
        slider.scrollLeft -= velocity; 
        velocity *= 0.93; // friction

        if (Math.abs(velocity) > 0.4) {
            momentumID = requestAnimationFrame(momentum);
        } else {
            resumeAutoScroll();
        }
    }
    momentum();
}



/* ============================
          TOUCH SUPPORT
   ============================ */

slider.addEventListener("touchstart", (e) => {
    isDragging = true;
    didDrag = false;
    dragStartX = e.touches[0].clientX;

    pauseAutoScroll();
    cancelAnimationFrame(momentumID);

    startX = e.touches[0].clientX;
    lastX = startX;
});

slider.addEventListener("touchmove", (e) => {
    if (!isDragging) return;

    const moved = Math.abs(e.touches[0].clientX - dragStartX);
    if (moved > 5) didDrag = true;

    currentX = e.touches[0].clientX;
    let delta = currentX - lastX;

    slider.scrollLeft -= delta * 1.3;
    velocity = delta;

    lastX = currentX;
});

slider.addEventListener("touchend", () => {
    isDragging = false;
    applyMomentum();
});



// DISABLE IMAGE DRAGGING
document.addEventListener("dragstart", (e) => e.preventDefault());
