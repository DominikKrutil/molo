const heroTitle = document.querySelector(".hero-h1");
const heroContent = document.querySelector(".hero-content");
const heroOverlay = document.querySelector(".hero-overlay");
const heroVideo = document.querySelector(".hero-video");
const videoBtn = document.querySelector(".video-btn");

function showIntro() {
    heroTitle.classList.remove("hide");
    heroContent.classList.remove("show");
    heroOverlay.classList.remove("light");
    videoBtn.classList.remove("active");
}

function showVideo() {
    heroTitle.classList.add("hide");
    heroContent.classList.add("show");
    heroOverlay.classList.add("light");
    videoBtn.classList.add("active");
}

setTimeout(() => {
    showVideo();
    heroVideo.play();
}, 3000);

videoBtn.addEventListener("click", () => {

    if (heroVideo.paused) {
        showVideo();
        heroVideo.play();
    } else {
        heroVideo.pause();
    }

});

heroVideo.addEventListener("pause", () => {
    showIntro();
});

heroVideo.addEventListener("play", () => {
    showVideo();
});

heroVideo.addEventListener("ended", () => {
    showIntro();

    heroVideo.currentTime = 0;
});