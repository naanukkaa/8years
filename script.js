/* =========================================================
   EDITABLE DATA
   Change names, dates, timeline, photos, jokes and chat here.
========================================================= */
/* =========================================
   KLIVLENDICHAMIA GEORGIAN CONVERTER
========================================= */

const klivlendichamiaMap = {
    "ა": "a",
    "ბ": "b",
    "გ": "g",
    "დ": "d",
    "ე": "e",
    "ვ": "v",
    "ზ": "z",
    "თ": "T",
    "ი": "i",
    "კ": "k",
    "ლ": "l",
    "მ": "m",
    "ნ": "n",
    "ო": "o",
    "პ": "p",
    "ჟ": "J",
    "რ": "r",
    "ს": "s",
    "ტ": "t",
    "უ": "u",
    "ფ": "f",
    "ქ": "q",
    "ღ": "R",
    "ყ": "y",
    "შ": "S",
    "ჩ": "C",
    "ც": "c",
    "ძ": "Z",
    "წ": "w",
    "ჭ": "W",
    "ხ": "x",
    "ჯ": "j",
    "ჰ": "h"
};

function convertKlivlendichamia(text) {
    return [...text]
        .map(char => klivlendichamiaMap[char] ?? char)
        .join("");
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".klivlendichamia").forEach(element => {
        element.textContent = convertKlivlendichamia(element.textContent);
    });
});


const websiteData = {
    names: {
        girl1: "[NAME]",
        girl2: "[NAME]",
        girl3: "[NAME]"
    },

    reunion: {
        time: "04:00",
        date: "[DATE]"
    },

    music: {
        title: "ჩვენი სიმღერა",
        file: "music/friendship.mp3"
    }
};

// 8-year timeline — edit year/text freely, add/remove entries
const timeline = [
    { year: "2018", text: "ჯერ კიდევ არ ვიცოდით, რამდენი რამ გველოდა წინ." },
    { year: "2019", text: "ამ დროისთვის უკვე ყველამ იცოდა — სამივეს ერთად ნახავდნენ." },
    { year: "2020", text: "აქ უკვე უკან დასახევი გზა აღარ არსებობდა." },
    { year: "2021", text: "გავიზარდეთ, მაგრამ რაღაცები არ შეცვლილა." },
    { year: "2022", text: "კიდევ უფრო მეტი მოგონება." },
    { year: "2023", text: "კიდევ უფრო მეტი სისულელე." },
    { year: "2024", text: "ჯერ კიდევ ერთად." },
    { year: "2025", text: "8 წელი." },
    { year: "2026", text: "და ახლა... ერთი ჩვენგანი სახლში ბრუნდება." }
];

// Photo scrapbook collage — add/remove/replace freely
const photos = [
    { src: "images/memories/memory-01.jpg", caption: "2018" },
    { src: "images/memories/memory-02.jpg", caption: "2019" },
    { src: "images/memories/memory-03.jpg", caption: "2020" },
    { src: "images/memories/memory-04.jpg", caption: "2021" },
    { src: "images/memories/memory-05.jpg", caption: "2022" },
    { src: "images/memories/memory-06.jpg", caption: "2023" },
    { src: "images/memories/memory-07.jpg", caption: "2024" }
];

// Inside jokes — clicking a card opens the modal with `text`
const memories = [
    { title: "„5 wuTSi moval„", text: "„ყველაზე დიდი ტყუილი ჩვენს ისტორიაში.“" },
    { title: "„aravis vetyviT„", text: "„მეორე დღეს უკვე სამივემ იცოდა.“" },
    { title: "„erTi foto gadaviRoT„", text: "„47 ფოტო მოგვიანებით...“" },
    { title: "„dRes adre daviZinoT„", text: "„04:17 AM — ისევ ონლაინ.“" }
];

// Group chat — appears sequentially. type: "msg" | "system" | "time"
const chatMessages = [
    { type: "time", text: "02:41" },
    { type: "msg", sender: "მზიკო", side: "left", text: "გღვიძავს?" },
    { type: "msg", sender: "ლიზი", side: "right", text: "კი" },
    { type: "msg", sender: "მზიკო", side: "left", text: "5-სთვის მივდივართ ხო?" },
    { type: "msg", sender: "ლიზი", side: "right", text: "კი" },
    { type: "msg", sender: "მზიკო", side: "left", text: "ნორმალურები ვართ?" },
    { type: "msg", sender: "ლიზი", side: "right", text: "არა 😭" },
    { type: "time", text: "04:18" },
    { type: "system", text: "„მივედით.“" },
    { type: "time", text: "04:27" },
    { type: "system", text: "„სად არის 😭“" },
    { type: "time", text: "05:00" },
    { type: "system", text: "„აიიიი მოდის!!!“" }
];

/* =========================================================
   INIT — run once DOM is ready
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
    applyEditableData();
    buildTimeline();
    buildPhotoCollage();
    buildJokes();
    initOpeningSequence();
    initScrollReveal();
    initCassetteAndMusic();
    initGroupChat();
    initBigNumberTilt();
    initConfetti();
});

/* =========================================================
   APPLY EDITABLE DATA TO STATIC LABELS
========================================================= */
function applyEditableData() {
    document.querySelectorAll("[data-name-key]").forEach(el => {
        const key = el.getAttribute("data-name-key");
        if (websiteData.names[key]) el.textContent = websiteData.names[key];
    });

    const reunionDateLabel = document.getElementById("reunionDateLabel");
    if (reunionDateLabel) reunionDateLabel.textContent = websiteData.reunion.date;

    const welcomeNameLabel = document.getElementById("welcomeNameLabel");
    if (welcomeNameLabel) welcomeNameLabel.textContent = websiteData.names.girl3;

    const musicTitleLabel = document.getElementById("musicTitleLabel");
    if (musicTitleLabel) musicTitleLabel.textContent = websiteData.music.title;

    const cassetteSongTitle = document.getElementById("cassetteSongTitle");
    if (cassetteSongTitle) cassetteSongTitle.textContent = websiteData.music.title;

    const audioSource = document.querySelector("#backgroundMusic source");
    if (audioSource) audioSource.setAttribute("src", websiteData.music.file);
}

/* =========================================================
   03 — TIMELINE BUILD
========================================================= */
function buildTimeline() {
    const track = document.getElementById("timelineTrack");
    if (!track) return;

    timeline.forEach(item => {
        const el = document.createElement("div");
        el.className = "timeline-item";
        el.setAttribute("data-reveal", "");
        el.innerHTML = `
            <span class="timeline-year">${item.year}</span>
            <p class="timeline-text">„${item.text}“</p>
        `;
        track.appendChild(el);
    });
}

/* =========================================================
   04 — PHOTO COLLAGE BUILD
========================================================= */
function buildPhotoCollage() {
    const collage = document.getElementById("photoCollage");
    if (!collage) return;

    photos.forEach(photo => {
        const el = document.createElement("div");
        el.className = "collage-item";
        el.innerHTML = `
            <img src="${photo.src}" alt="მოგონება ${photo.caption}" loading="lazy">
            <span class="collage-note">${photo.note}</span>
            <span class="polaroid-caption">${photo.caption}</span>
        `;
        collage.appendChild(el);
    });
}

/* =========================================================
   06 — INSIDE JOKES BUILD + MODAL
========================================================= */
function buildJokes() {
    const grid = document.getElementById("jokesGrid");
    if (!grid) return;

    const modalEl = document.getElementById("memoryModal");
    const modalTitle = document.getElementById("memoryModalLabel");
    const modalBody = document.getElementById("memoryModalBody");
    const bsModal = window.bootstrap ? new bootstrap.Modal(modalEl) : null;

    memories.forEach(memory => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "joke-card";
        card.innerHTML = `
            <p class="joke-card-quote">${memory.title}</p>
            <span class="joke-card-hint">დააჭირე</span>
        `;
        card.addEventListener("click", () => {
            modalTitle.textContent = memory.title;
            modalBody.textContent = memory.text;
            if (bsModal) bsModal.show();
        });
        grid.appendChild(card);
    });
}


/* =========================================================
   01 — OPENING SEQUENCE
========================================================= */
function initOpeningSequence() {
    const lines = document.querySelectorAll(".opening-line, .opening-btn");
    lines.forEach((el, i) => {
        setTimeout(() => {
            el.classList.add("line-visible");
        }, 400 + i * 550);
    });

    const btn = document.getElementById("openScrapbookBtn");
    if (btn) {
        btn.addEventListener("click", () => {
            document.getElementById("hero").scrollIntoView({ behavior: "smooth" });
        });
    }
}

/* =========================================================
   SCROLL REVEAL — IntersectionObserver for [data-reveal]
========================================================= */
function initScrollReveal() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });

    targets.forEach(t => observer.observe(t));
}

/* =========================================================
   09 — CASSETTE ANIMATION + MUSIC PLAYER
========================================================= */
function initCassetteAndMusic() {
    const musicSection = document.getElementById("music");
    const cassette = document.getElementById("cassetteEl");
    const audio = document.getElementById("backgroundMusic");
    const playPauseBtn = document.getElementById("playPauseBtn");
    const playIcon = document.getElementById("playIcon");
    const pauseIcon = document.getElementById("pauseIcon");
    const progressBar = document.getElementById("progressBar");
    const volumeBar = document.getElementById("volumeBar");
    const currentTimeLabel = document.getElementById("currentTime");
    const durationTimeLabel = document.getElementById("durationTime");
    const soundwave = document.getElementById("soundwave");
    const autoplayFallbackBtn = document.getElementById("autoplayFallbackBtn");

    if (!musicSection || !cassette || !audio) return;

    let hasAnimated = false;

    const formatTime = (seconds) => {
        if (!isFinite(seconds)) return "00:00";
        const m = Math.floor(seconds / 60).toString().padStart(2, "0");
        const s = Math.floor(seconds % 60).toString().padStart(2, "0");
        return `${m}:${s}`;
    };

    function attemptPlay() {
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    setPlayingUI(true);
                    autoplayFallbackBtn.classList.add("d-none");
                })
                .catch(() => {
                    // Autoplay blocked — show fallback button, keep cassette inserted
                    autoplayFallbackBtn.classList.remove("d-none");
                });
        }
    }

    function setPlayingUI(isPlaying) {
        playIcon.classList.toggle("d-none", isPlaying);
        pauseIcon.classList.toggle("d-none", !isPlaying);
        soundwave.classList.toggle("playing", isPlaying);
        cassette.classList.toggle("reels-spin", isPlaying);
    }

    function runCassetteSequence() {
        if (hasAnimated) return;
        hasAnimated = true;

        // Step 1: cassette appears just outside the player
        cassette.classList.add("cassette-appear");

        // Step 2 + 3: after ~0.5s, slide it into the player
        setTimeout(() => {
            cassette.classList.add("cassette-inserted");
        }, 500);

        // Step 4: mechanical click once the slide finishes (~0.5s + 0.9s transition)
        setTimeout(() => {
            cassette.classList.add("cassette-click");
        }, 1400);

        // Step 5: reels start spinning + Step 6: music starts (~1.5-2s total)
        setTimeout(() => {
            cassette.classList.add("reels-spin");
            attemptPlay();
        }, 1700);
    }

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCassetteSequence();
            }
        });
    }, { threshold: 0.4 });

    sectionObserver.observe(musicSection);

    // Manual play/pause
    playPauseBtn.addEventListener("click", () => {
        if (audio.paused) {
            attemptPlay();
        } else {
            audio.pause();
            setPlayingUI(false);
        }
    });

    // Fallback button for blocked autoplay
    autoplayFallbackBtn.addEventListener("click", () => {
        attemptPlay();
    });

    audio.addEventListener("play", () => setPlayingUI(true));
    audio.addEventListener("pause", () => setPlayingUI(false));

    audio.addEventListener("loadedmetadata", () => {
        durationTimeLabel.textContent = formatTime(audio.duration);
    });

    audio.addEventListener("timeupdate", () => {
        if (audio.duration) {
            progressBar.value = (audio.currentTime / audio.duration) * 100;
            currentTimeLabel.textContent = formatTime(audio.currentTime);
        }
    });

    progressBar.addEventListener("input", () => {
        if (audio.duration) {
            audio.currentTime = (progressBar.value / 100) * audio.duration;
        }
    });

    volumeBar.addEventListener("input", () => {
        audio.volume = volumeBar.value / 100;
    });
    audio.volume = volumeBar.value / 100;
}

/* =========================================================
   08 — GROUP CHAT SEQUENTIAL PLAYBACK
========================================================= */
function initGroupChat() {
    const chatSection = document.getElementById("chat");
    const chatBody = document.getElementById("chatBody");
    if (!chatSection || !chatBody) return;

    let hasPlayed = false;

    function renderNextMessage(index) {
        if (index >= chatMessages.length) return;
        const item = chatMessages[index];

        if (item.type === "msg") {
            const typing = document.createElement("div");
            typing.className = "chat-typing";
            typing.innerHTML = "<span></span><span></span><span></span>";
            chatBody.appendChild(typing);
            chatBody.scrollTop = chatBody.scrollHeight;

            setTimeout(() => {
                typing.remove();
                const bubble = document.createElement("div");
                bubble.className = `chat-bubble chat-${item.side}`;
                bubble.innerHTML = `<span class="chat-bubble-sender">${item.sender}</span>${item.text}`;
                chatBody.appendChild(bubble);
                chatBody.scrollTop = chatBody.scrollHeight;
                setTimeout(() => renderNextMessage(index + 1), 500);
            }, 700);
        } else {
            const el = document.createElement("div");
            el.className = item.type === "time" ? "chat-time" : "chat-bubble chat-system";
            el.textContent = item.text;
            chatBody.appendChild(el);
            chatBody.scrollTop = chatBody.scrollHeight;
            setTimeout(() => renderNextMessage(index + 1), 600);
        }
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasPlayed) {
                hasPlayed = true;
                renderNextMessage(0);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(chatSection);
}

/* =========================================================
   10 — BIG "8" SUBTLE SCROLL TILT
========================================================= */
function initBigNumberTilt() {
    const bigEight = document.getElementById("bigEight");
    if (!bigEight) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    window.addEventListener("scroll", () => {
        const rect = bigEight.getBoundingClientRect();
        const windowH = window.innerHeight;
        const progress = 1 - Math.min(Math.max(rect.top / windowH, 0), 1);
        const rotation = (progress - 0.5) * 14;
        bigEight.style.transform = `rotate(${rotation}deg)`;
    }, { passive: true });
}

/* =========================================================
   FINAL BUTTON — SUBTLE CONFETTI / FALLING PAPER
========================================================= */
function initConfetti() {
    const btn = document.getElementById("confettiBtn");
    const canvas = document.getElementById("confettiCanvas");
    if (!btn || !canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationId = null;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const shapes = ["♡", "✦", "✧", "❤"];
    const colors = ["#b85d5d", "#d6ad61", "#70869a", "#29251f"];

    function createParticles() {
        const count = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 26;
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: -20 - Math.random() * 200,
                size: 12 + Math.random() * 10,
                speedY: 1.2 + Math.random() * 1.6,
                speedX: (Math.random() - 0.5) * 1.2,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 4,
                shape: shapes[Math.floor(Math.random() * shapes.length)],
                color: colors[Math.floor(Math.random() * colors.length)],
                life: 0,
                maxLife: 260 + Math.random() * 60
            });
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.y += p.speedY;
            p.x += p.speedX;
            p.rotation += p.rotationSpeed;
            p.life++;

            ctx.save();
            ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
            ctx.translate(p.x, p.y);
            ctx.rotate((p.rotation * Math.PI) / 180);
            ctx.font = `${p.size}px sans-serif`;
            ctx.fillStyle = p.color;
            ctx.textAlign = "center";
            ctx.fillText(p.shape, 0, 0);
            ctx.restore();
        });

        particles = particles.filter(p => p.life < p.maxLife && p.y < canvas.height + 40);

        if (particles.length > 0) {
            animationId = requestAnimationFrame(animate);
        } else {
            cancelAnimationFrame(animationId);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
    }

    btn.addEventListener("click", () => {
        createParticles();
        if (!animationId) animate();
    });
}

function initScrollReveal() {
    const targets = document.querySelectorAll(
        "[data-reveal], .timeline-item, [data-reveal-stagger]"
    );

    if (!targets.length) return;

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);
            });
        },
        {
            threshold: 0.15,
            rootMargin: "0px 0px -80px 0px"
        }
    );

    targets.forEach(target => observer.observe(target));
}

