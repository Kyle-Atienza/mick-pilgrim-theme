const quickMickPicks = document.querySelectorAll(
    ".gh-content .quick-mick-pick",
);

quickMickPicks.forEach((pick) => {
    const video = pick.querySelector("video");
    const playIcon = pick.querySelector("svg.play-icon");
    const pauseIcon = pick.querySelector("svg.pause-icon");

    if (!video || !playIcon || !pauseIcon) return;

    pauseIcon.style.display = "none";

    video.addEventListener("click", () => {
        if (video.paused) {
            video.play();
            pauseIcon.style.display = "none";
            playIcon.style.display = "block";
        } else {
            video.pause();
            pauseIcon.style.display = "block";
            playIcon.style.display = "none";
        }
    });
});

document.addEventListener("click", (event) => {
    const poster = event.target.closest(".quick-mick-pick__poster");
    if (!poster) return;

    const media = poster.closest(".quick-mick-pick__media");
    const iframe = media?.querySelector("iframe[data-src]");
    if (!iframe) return;

    iframe.src = iframe.dataset.src;
    poster.hidden = true;
});
