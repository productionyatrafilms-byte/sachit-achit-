// Shared UI sounds (same set as Gyan Panchami). One Audio object per sound, reused so a
// quick second click restarts the sound instead of stacking playbacks.
//
//   language toggle      -> Eng / Hin / Guj .mpeg
//   home / back buttons  -> pop.mp3
//   slider arrows        -> swiper.mp3
//   topic (sub-point) links: side tabs and index menu circles -> topic.mp3 (first 1s only)
//   down-arrow button    -> transistion-click.mp3 (played from index.js)

var sachitSounds = {
    pop: new Audio("./assets/audio/pop.mp3"),
    swiper: new Audio("./assets/audio/swiper.mp3"),
    topic: new Audio("./assets/audio/topic.mp3"),
    transition: new Audio("./assets/audio/transistion-click.mp3"),
    lang: {
        English: new Audio("./assets/audio/Eng.mpeg"),
        Hindi: new Audio("./assets/audio/Hin.mpeg"),
        Gujrati: new Audio("./assets/audio/Guj.mpeg")
    }
};

function playSound(audio) {
    try {
        audio.currentTime = 0;
        var started = audio.play();
        if (started !== undefined) {
            started.catch(function () {});
        }
    } catch (e) {}
}

// Navigating on the same tick as the click would kill the page (and the sound) before it is
// heard, so wait `delayMs` first; the sound is stopped as the page changes.
function playSoundThenNavigate(audio, href, delayMs) {
    playSound(audio);
    setTimeout(function () {
        audio.pause();
        window.location.href = href;
    }, delayMs || 120);
}

(function () {
    // Language toggle: only on a real click of E / H / G, never on the val() calls that
    // re-apply the stored language when a page loads.
    document.querySelectorAll('#language input[type="radio"]').forEach(function (input) {
        input.addEventListener("click", function () {
            var audio = sachitSounds.lang[input.value];
            if (audio) {
                playSound(audio);
            }
        });
    });

    // Delegated, so buttons that slides.js builds later are covered too.
    document.addEventListener("click", function (event) {
        var target = event.target;
        if (!target.closest) {
            return;
        }

        // Home / back buttons
        var homeLink = target.closest(".back-btn, .home-btn-1");
        if (homeLink) {
            var homeHref = homeLink.getAttribute("href");
            if (homeHref) {
                event.preventDefault();
                playSoundThenNavigate(sachitSounds.pop, homeHref);
            } else {
                playSound(sachitSounds.pop);
            }
            return;
        }

        // Slider arrows
        if (target.closest(".btn-prev, .btn-next")) {
            playSound(sachitSounds.swiper);
            return;
        }

        // Side tabs (topic links). The index menu circles play their own sound in index.js.
        var tab = target.closest(".side-tab");
        if (tab && tab.getAttribute("href")) {
            event.preventDefault();
            playSoundThenNavigate(sachitSounds.topic, tab.getAttribute("href"), 1000);
        }
    });
})();
