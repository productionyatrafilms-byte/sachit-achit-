// Topic pages — builds title, video slides, captions and side tabs from SACHIT_TOPICS
// (assets/js/data.js), then starts the Swiper sliders.
// The page picks its topic with <body data-topic="N">.

(function () {
    var topicId = parseInt(document.body.getAttribute("data-topic"), 10);
    var topic = SACHIT_TOPICS.filter(function (t) {
        return t.id === topicId;
    })[0];

    if (!topic) {
        return;
    }

    var LANGS = [
        ["english", "en"],
        ["hindi", "hi"],
        ["gujrati", "gu"]
    ];

    // Fills `parent` with one span per language (english / hindi / gujrati).
    // `pick(code)` returns a string, or an array of lines that are joined with <br>.
    function addLanguageSpans(parent, pick) {
        LANGS.forEach(function (lang) {
            var span = document.createElement("span");
            var value = pick(lang[1]);
            span.className = lang[0];

            if (Array.isArray(value)) {
                value.forEach(function (line, index) {
                    if (index > 0) {
                        span.appendChild(document.createElement("br"));
                    }
                    span.appendChild(document.createTextNode(line));
                });
            } else {
                span.textContent = value;
            }
            parent.appendChild(span);
        });
    }

    function make(tag, className) {
        var el = document.createElement(tag);
        el.className = className;
        return el;
    }

    document.title = topic.title.en;

    // ---- Heading ----
    addLanguageSpans(document.getElementById("topicTitle"), function (code) {
        return topic.title[code];
    });

    // ---- Video + caption slides ----
    var videoWrapper = document.getElementById("videoSlides");
    var captionWrapper = document.getElementById("captionSlides");

    topic.slides.forEach(function (slide, index) {
        var videoSlide = make("div", "swiper-slide");
        var video = make("video", "slide-video");
        video.src = "./assets/videos/" + topic.id + "/" + slide.video;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        // Only the first video preloads; the rest stay at "none" until their slide is active.
        video.preload = index === 0 ? "auto" : "none";
        video.setAttribute("muted", "");
        video.setAttribute("playsinline", "");
        videoSlide.appendChild(video);
        videoWrapper.appendChild(videoSlide);

        var captionSlide = make("div", "swiper-slide");
        var caption = make("p", "caption-text");
        addLanguageSpans(caption, function (code) {
            return slide.text[code];
        });
        captionSlide.appendChild(caption);
        captionWrapper.appendChild(captionSlide);
    });

    // ---- Side tabs (one per topic, each links to its page) ----
    var tabs = document.getElementById("sideTabs");

    SACHIT_TOPICS.forEach(function (item) {
        var tab = make("a", "side-tab side-tab-" + item.id + (item.id === topic.id ? " is-active" : ""));
        tab.href = "./" + item.page;
        tab.appendChild(make("div", "side-tab-plate"));
        tab.appendChild(make("div", "side-tab-dot"));

        var number = make("span", "side-tab-number");
        number.textContent = item.id;
        tab.appendChild(number);

        var label = make("p", "side-tab-label");
        addLanguageSpans(label, function (code) {
            return item.title[code];
        });
        tab.appendChild(label);
        tabs.appendChild(tab);
    });

    // Re-apply the chosen language to the spans that were just created.
    if (typeof val === "function") {
        val(sessionStorage.getItem("lang") || "English");
    }

    // ---- Sliders ----
    var videos = Array.prototype.slice.call(videoWrapper.querySelectorAll("video"));

    // The active slide's video preloads fully and plays; every other video is paused, reset
    // and set back to preload "none" so it doesn't download until its slide is reached.
    function syncSlideVideos() {
        videos.forEach(function (video, index) {
            if (index === imageSwiper.activeIndex) {
                video.preload = "auto";
                var started = video.play();
                if (started && started.catch) {
                    started.catch(function () {});
                }
            } else {
                video.preload = "none";
                video.pause();
                video.currentTime = 0;
            }
        });
    }

    var captionSwiper = new Swiper(".caption-swiper", {
        slidesPerView: 1,
        speed: 600,
        allowTouchMove: false
    });

    var imageSwiper = new Swiper(".image-swiper", {
        direction: "horizontal",
        slidesPerView: 1,
        speed: 600,
        effect: "slide",
        loop: false,
        grabCursor: true,
        keyboard: {
            enabled: true,
            onlyInViewport: true
        },
        resistance: true,
        resistanceRatio: 0.85,
        navigation: {
            nextEl: ".btn-next",
            prevEl: ".btn-prev"
        },
        controller: {
            control: captionSwiper
        },
        on: {
            slideChange: syncSlideVideos
        }
    });

    syncSlideVideos();

    // Browsers refuse to start video in a hidden tab, so pick the active one back up when shown.
    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) {
            syncSlideVideos();
        }
    });

    // A topic can flag an `endLink`: an arrow link that appears on the last slide and jumps
    // to another page (the last topic links to pranam.html).
    if (topic.endLink) {
        var endLink = make("a", "pranam-end-link");
        endLink.href = "./" + topic.endLink.page;
        var arrow = document.createElement("img");
        arrow.src = "./assets/images/arowAsset.png";
        arrow.alt = "";
        endLink.appendChild(arrow);
        var endLabel = make("span", "pranam-end-link-label");
        addLanguageSpans(endLabel, function (code) {
            return topic.endLink.label[code];
        });
        endLink.appendChild(endLabel);
        document.getElementById("stage").appendChild(endLink);

        if (typeof val === "function") {
            val(sessionStorage.getItem("lang") || "English");
        }

        var syncEndLink = function () {
            endLink.classList.toggle("is-visible", imageSwiper.activeIndex === topic.slides.length - 1);
        };
        imageSwiper.on("slideChange", syncEndLink);
        syncEndLink();
    }
})();
