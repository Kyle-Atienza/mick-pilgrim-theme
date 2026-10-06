function initializeQuickMickPicks() {
    const quickMickPicks = document.querySelectorAll(
        ".gh-content .quick-mick-pick",
    );
    const players = (initializeQuickMickPicks.players ??= new WeakMap());

    quickMickPicks.forEach((pick) => {
        const playIcon = pick.querySelector("svg.play-icon");
        const pauseIcon = pick.querySelector("svg.pause-icon");
        const media = pick.querySelector(".quick-mick-pick__media");
        const playerElement = pick.querySelector("#quick-mick-pick__yt-player");

        if (playIcon && pauseIcon) pauseIcon.style.display = "none";
        if (!window.YT?.Player || !media?.dataset.videoId || !playerElement)
            return;
        if (players.has(pick)) return;

        const playerState = { player: null };
        players.set(pick, playerState);

        new window.YT.Player(playerElement, {
            videoId: media.dataset.videoId,
            playerVars: {
                playsinline: 1,
                controls: 0,
                cc_load_policy: 0,
            },
            events: {
                onReady(event) {
                    playerState.player = event.target;
                },
            },
        });
    });
}

window.onYouTubeIframeAPIReady = initializeQuickMickPicks;

if (!window.YT) {
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName("script")[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

document.addEventListener("click", (event) => {
    const poster = event.target.closest(".quick-mick-pick__poster");
    if (!poster) return;

    const pick = poster.closest(".quick-mick-pick");
    const playerState = pick && initializeQuickMickPicks.players?.get(pick);
    if (typeof playerState?.player?.playVideo !== "function") return;

    poster.hidden = true;
    playerState.player.playVideo();
});

initializeQuickMickPicks();
