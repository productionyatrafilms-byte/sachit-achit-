// index page — drag the handle to pack the veg into the circle, reveal the title,
// the down arrow opens the four-circle menu; a circle drops everything away and
// moves on to the next page.

(function () {
    var stage = document.getElementById("stage");
    var handle = document.getElementById("dragHandle");
    var TRACK = 0.72781; // handle travel as a fraction of the stage width
    var DONE_AT = 0.98;

    var startX = 0;
    var startDrag = 0;
    var current = 0;
    var dragging = false;

    function setDrag(value) {
        current = Math.max(0, Math.min(1, value));
        stage.style.setProperty("--drag", current);
        handle.setAttribute("aria-valuenow", Math.round(current * 100));
    }

    function reveal() {
        setDrag(1);
        stage.classList.add("is-revealed");
        stage.style.setProperty("--reveal", 1);
    }

    function release() {
        if (!dragging) {
            return;
        }
        dragging = false;
        handle.classList.remove("is-grabbing");

        if (current >= DONE_AT) {
            reveal();
            return;
        }

        stage.classList.add("is-snapping");
        setDrag(0);
        window.setTimeout(function () {
            stage.classList.remove("is-snapping");
        }, 500);
    }

    // ---- Scroll / swipe scrubs the same progress as the handle ----
    var SCROLL_RANGE = 200; // px of wheel or swipe travel for a full 0..1 (two mouse-wheel notches)
    var target = 0;
    var easing = false;
    var lastTouchY = null;

    function scrubActive() {
        return !dragging && !stage.classList.contains("is-revealed");
    }

    var lastFrame = 0;

    function ease(now) {
        if (!scrubActive()) {
            easing = false;
            return;
        }
        var dt = lastFrame ? Math.min(now - lastFrame, 100) : 16;
        lastFrame = now;
        var diff = target - current;
        if (Math.abs(diff) < 0.0005) {
            setDrag(target);
            easing = false;
        } else {
            setDrag(current + diff * (1 - Math.exp(-dt / 90)));
            window.requestAnimationFrame(ease);
        }
        if (current >= DONE_AT) {
            easing = false;
            reveal();
        }
    }

    function scrubTo(value) {
        target = Math.max(0, Math.min(1, value));
        if (!easing) {
            easing = true;
            lastFrame = 0;
            window.requestAnimationFrame(ease);
        }
    }

    function scrub(pixels) {
        scrubTo((easing ? target : current) + pixels / SCROLL_RANGE);
    }

    window.addEventListener("wheel", function (event) {
        if (!scrubActive()) {
            return;
        }
        event.preventDefault();
        scrub(event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY);
    }, { passive: false });

    window.addEventListener("touchstart", function (event) {
        lastTouchY = event.touches[0].clientY;
    }, { passive: true });

    window.addEventListener("touchmove", function (event) {
        if (!scrubActive() || lastTouchY === null || event.target === handle) {
            return;
        }
        var y = event.touches[0].clientY;
        event.preventDefault();
        scrub((lastTouchY - y) * 1.5);
        lastTouchY = y;
    }, { passive: false });

    window.addEventListener("keydown", function (event) {
        if (!scrubActive() || event.target === handle) {
            return;
        }
        if (event.key === "ArrowDown" || event.key === "PageDown") {
            scrub(SCROLL_RANGE * 0.5);
        } else if (event.key === "ArrowUp" || event.key === "PageUp") {
            scrub(-SCROLL_RANGE * 0.5);
        }
    });

    // ---- Menu circles: text + link come from assets/js/data.js (en / hi / gu) ----
    if (typeof SACHIT_TOPICS !== "undefined") {
        var LANGS = [["english", "en"], ["hindi", "hi"], ["gujrati", "gu"]];

        SACHIT_TOPICS.forEach(function (topic) {
            var circle = document.querySelector(".menu-circle-" + topic.id);
            if (!circle) {
                return;
            }
            circle.setAttribute("href", "./" + topic.page);

            // One <p>: the number on its own line, then the title wrapping naturally.
            var text = circle.querySelector(".menu-circle-text");
            text.textContent = "";
            LANGS.forEach(function (lang) {
                var span = document.createElement("span");
                span.className = lang[0];

                var number = document.createElement("span");
                number.className = "menu-circle-number";
                number.textContent = topic.id + ".";
                span.appendChild(number);

                span.appendChild(document.createTextNode(topic.title[lang[1]]));
                text.appendChild(span);
            });
        });

        if (typeof val === "function") {
            val(sessionStorage.getItem("lang") || "English");
        }
    }

    var nextBtn = document.querySelector(".next-btn");
    nextBtn.addEventListener("click", function (event) {
        if (stage.classList.contains("is-menu")) {
            return;
        }
        event.preventDefault();
        if (!stage.classList.contains("is-revealed")) {
            return;
        }
        playSound(sachitSounds.transition);
        stage.classList.add("is-menu");
        stage.style.setProperty("--menu", 1);
    });

    document.querySelectorAll(".menu-circle").forEach(function (circle) {
        circle.addEventListener("click", function (event) {
            event.preventDefault();
            if (stage.classList.contains("is-leaving")) {
                return;
            }
            stage.classList.add("is-leaving");
            stage.style.setProperty("--leave", 1);
            playSound(sachitSounds.topic);
            window.setTimeout(function () {
                sachitSounds.topic.pause();
                window.location.href = circle.getAttribute("href");
            }, 1000);
        });
    });

    handle.addEventListener("pointerdown", function (event) {
        if (stage.classList.contains("is-revealed")) {
            return;
        }
        dragging = true;
        target = current;
        startX = event.clientX;
        startDrag = current;
        stage.classList.remove("is-snapping");
        handle.classList.add("is-grabbing");
        handle.setPointerCapture(event.pointerId);
        event.preventDefault();
    });

    handle.addEventListener("pointermove", function (event) {
        if (!dragging) {
            return;
        }
        var travel = stage.getBoundingClientRect().width * TRACK;
        setDrag(startDrag + (event.clientX - startX) / travel);
    });

    handle.addEventListener("pointerup", release);
    handle.addEventListener("pointercancel", release);

    handle.addEventListener("keydown", function (event) {
        if (stage.classList.contains("is-revealed")) {
            return;
        }
        if (event.key === "ArrowRight") {
            setDrag(current + 0.1);
        } else if (event.key === "ArrowLeft") {
            setDrag(current - 0.1);
        } else {
            return;
        }
        if (current >= DONE_AT) {
            reveal();
        }
        event.preventDefault();
    });
})();
