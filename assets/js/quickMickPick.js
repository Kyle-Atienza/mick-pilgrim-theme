const tag = document.createElement("script");

tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName("script")[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

function initializeQuickMickPicks() {
    const quickMickPicks = document.querySelectorAll(
        ".gh-content .quick-mick-pick",
    );

    let player;

    quickMickPicks.forEach((pick) => {
        const playIcon = pick.querySelector("svg.play-icon");
        const pauseIcon = pick.querySelector("svg.pause-icon");
        const media = pick.querySelector(".quick-mick-pick__media");

        function onYouTubeIframeAPIReady() {
            player = new YT.Player("quick-mick-pick__yt-player", {
                videoId: media.dataset.videoId,
                playerVars: {
                    playsinline: 1,
                    controls: 0,
                    cc_load_policy: 0,
                },
            });
        }
        onYouTubeIframeAPIReady();

        if (!playIcon || !pauseIcon) return;

        pauseIcon.style.display = "none";
    });

    document.addEventListener("click", (event) => {
        const poster = event.target.closest(".quick-mick-pick__poster");
        if (!poster) return;

        poster.hidden = true;
        player.playVideo();
    });
}

initializeQuickMickPicks();
