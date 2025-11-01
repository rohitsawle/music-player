let progress = document.getElementById("progress");
let song = document.getElementById("song");
let ctrlIcon = document.getElementById("ctrlIcon");

// Wait for the metadata to load before setting the progress range
song.onloadedmetadata = function() {
    progress.max = song.duration;
    progress.value = song.currentTime;
};

setInterval(() => {
    progress.value = song.currentTime;
}, 500);

function playPause() {
    if (ctrlIcon.classList.contains("fa-pause")) {
        song.pause();
        ctrlIcon.classList.remove("fa-pause");
        ctrlIcon.classList.add("fa-play");
    } else {
        song.play();
        ctrlIcon.classList.add("fa-pause");
        ctrlIcon.classList.remove("fa-play");
    }
}

// Update progress bar while song is playing
song.addEventListener("timeupdate", () => {
    progress.value = song.currentTime;
});

// Allow user to change song time by dragging the slider
progress.onchange = function() {
    song.currentTime = progress.value;
    song.play();
    ctrlIcon.classList.add("fa-pause");
    ctrlIcon.classList.remove("fa-play");
};
