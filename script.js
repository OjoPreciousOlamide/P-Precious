let music;

window.addEventListener("load", () => {
    music = document.getElementById("bgMusic");

    if (music) {
        music.volume = 0.5;
        music.play().catch(() => { });
    }
});

/* start music on first click (fix autoplay block) */
document.addEventListener("click", () => {
    if (music && music.paused) {
        music.play();
    }
});

/* popup */
function showMessage() {
    document.getElementById("popup").style.display = "flex";
}

function closeMessage() {
    document.getElementById("popup").style.display = "none";
}