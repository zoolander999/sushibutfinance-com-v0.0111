(function () {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let mediaConfig = null;
    let ambientAudio = null;
    let audioCtx = null;
    let ambientNodes = null;

    init();

    async function init() {
        try {
            const res = await fetch('media.json', { cache: 'no-store' });
            if (res.ok) mediaConfig = await res.json();
        } catch (_) { /* use defaults */ }

        initLaunchCountdown();
        initHeroVideo();
        initReels();
        initSoundToggle();
        initTapFeedback();
    }

    function initLaunchCountdown() {
        const el = document.getElementById('launch-countdown');
        if (!el) return;

        const key = 'monke_launch_target';
        let target = localStorage.getItem(key);
        if (!target) {
            const mins = mediaConfig?.launchOffsetMinutes ?? 213;
            target = String(Date.now() + mins * 60 * 1000);
            localStorage.setItem(key, target);
        }

        const tick = () => {
            const diff = Number(target) - Date.now();
            if (diff <= 0) {
                el.textContent = 'v0.01 is live';
                el.classList.add('is-live');
                return;
            }
            const h = Math.floor(diff / 3600000);
            const m = Math.floor((diff % 3600000) / 60000);
            const s = Math.floor((diff % 60000) / 1000);
            el.textContent = `v0.01 in ${pad(h)}:${pad(m)}:${pad(s)}`;
        };
        tick();
        setInterval(tick, 1000);
    }

    function pad(n) {
        return String(n).padStart(2, '0');
    }

    function initHeroVideo() {
        const video = document.getElementById('hero-video');
        const fallback = document.getElementById('hero-fallback-img');
        if (!video) return;

        const hero = mediaConfig?.hero;
        const poster = hero?.poster || 'img/hero-club.jpg';
        video.setAttribute('poster', poster);
        if (fallback) fallback.src = poster;

        const sources = hero?.sources || [
            { src: 'media/hero.mp4', type: 'video/mp4' },
            { src: 'media/hero.webm', type: 'video/webm' }
        ];

        video.innerHTML = sources
            .map((s) => `<source src="${s.src}" type="${s.type}">`)
            .join('');

        const showFallback = () => {
            video.classList.add('is-hidden');
            if (fallback) fallback.classList.remove('is-hidden');
        };

        video.addEventListener('error', showFallback);

        if (reducedMotion) {
            showFallback();
            return;
        }

        video.muted = true;
        video.playsInline = true;
        video.loop = true;
        video.setAttribute('playsinline', '');
        video.setAttribute('webkit-playsinline', '');

        const tryPlay = () => {
            video.play().then(() => {
                video.classList.add('is-playing');
                if (fallback) fallback.classList.add('is-hidden');
            }).catch(showFallback);
        };

        if (video.readyState >= 2) tryPlay();
        else video.addEventListener('loadeddata', tryPlay, { once: true });

        document.getElementById('hero-play-btn')?.addEventListener('click', () => {
            video.muted = false;
            tryPlay();
        });
    }

    function initReels() {
        const track = document.getElementById('reels-track');
        if (!track) return;

        const reels = mediaConfig?.reels || [];
        track.innerHTML = reels.map((reel, i) => {
            const src = reel.sources?.[0]?.src || '';
            const poster = reel.poster || '';
            return `
                <article class="reel-card" data-reel="${i}">
                    <div class="reel-video-wrap">
                        <video class="reel-video" muted playsinline loop preload="metadata" poster="${poster}" data-src="${src}">
                            ${(reel.sources || []).map((s) => `<source data-src="${s.src}" type="${s.type}">`).join('')}
                        </video>
                        <button type="button" class="reel-play-btn" aria-label="Play ${reel.title}">▶</button>
                    </div>
                    <p class="reel-title">${reel.title}</p>
                </article>
            `;
        }).join('');

        const videos = track.querySelectorAll('.reel-video');
        const reelObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                const v = entry.target;
                if (entry.isIntersecting && entry.intersectionRatio > 0.6) {
                    loadAndPlayReel(v);
                } else {
                    v.pause();
                }
            });
        }, { threshold: [0, 0.6] });

        videos.forEach((v) => reelObserver.observe(v));

        track.querySelectorAll('.reel-play-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const v = btn.closest('.reel-card')?.querySelector('.reel-video');
                if (v) {
                    v.muted = false;
                    loadAndPlayReel(v);
                    playUIClick();
                }
            });
        });
    }

    function loadAndPlayReel(video) {
        if (reducedMotion) return;
        const src = video.dataset.src;
        if (!src) return;
        if (!video.querySelector('source[src]')) {
            video.querySelectorAll('source').forEach((s) => {
                if (s.dataset.src) {
                    s.src = s.dataset.src;
                }
            });
            video.load();
        }
        video.muted = true;
        video.play().catch(() => {});
        video.closest('.reel-card')?.classList.add('is-playing');
    }

    function initSoundToggle() {
        const btn = document.getElementById('sound-toggle');
        if (!btn) return;

        btn.addEventListener('click', async () => {
            playUIClick();
            const on = btn.classList.toggle('is-on');
            btn.setAttribute('aria-pressed', on);
            btn.setAttribute('aria-label', on ? 'Mute ambience' : 'Enable ambience');

            if (on) await startAmbient();
            else stopAmbient();
        });
    }

    async function startAmbient() {
        const file = mediaConfig?.ambient || 'media/ambient.mp3';
        if (!ambientAudio) {
            ambientAudio = new Audio(file);
            ambientAudio.loop = true;
            ambientAudio.volume = 0.35;
        }
        try {
            await ambientAudio.play();
            return;
        } catch (_) {
            startSynthAmbient();
        }
    }

    function stopAmbient() {
        if (ambientAudio) {
            ambientAudio.pause();
            ambientAudio.currentTime = 0;
        }
        stopSynthAmbient();
    }

    function startSynthAmbient() {
        if (ambientNodes || reducedMotion) return;
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        osc.type = 'sine';
        osc.frequency.value = 110;
        filter.type = 'lowpass';
        filter.frequency.value = 400;
        gain.gain.value = 0.04;
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        ambientNodes = { osc, gain };
    }

    function stopSynthAmbient() {
        if (!ambientNodes) return;
        try {
            ambientNodes.osc.stop();
            ambientNodes.gain.disconnect();
        } catch (_) {}
        ambientNodes = null;
    }

    function playUIClick() {
        if (reducedMotion) return;
        try {
            audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
            const o = audioCtx.createOscillator();
            const g = audioCtx.createGain();
            o.frequency.value = 520;
            g.gain.value = 0.08;
            o.connect(g);
            g.connect(audioCtx.destination);
            o.start();
            g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
            o.stop(audioCtx.currentTime + 0.08);
        } catch (_) {}
    }

    function initTapFeedback() {
        document.querySelectorAll('.menu-toggle, .learn-more-btn, .nav-link, .reel-play-btn').forEach((el) => {
            el.addEventListener('click', playUIClick, { passive: true });
        });
    }
})();
