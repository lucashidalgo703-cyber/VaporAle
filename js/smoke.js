// Vape Smoke & Intro Video + Custom Sound Engine — VaporAle
(function() {
    // Motor de sonido cyberpunk personalizado (Web Audio API) para reemplazar el audio del video
    function createCyberVapeSoundEngine() {
        let audioCtx = null;
        let isMuted = false;
        let hasStarted = false;
        let exhalePlayed = false;

        function ensureContext() {
            if (!audioCtx) {
                const Ctx = window.AudioContext || window.webkitAudioContext;
                if (Ctx) audioCtx = new Ctx();
            }
            if (audioCtx && audioCtx.state === "suspended") {
                return audioCtx.resume().then(() => true).catch(() => false);
            }
            return Promise.resolve(Boolean(audioCtx && audioCtx.state === "running"));
        }

        function createNoiseBuffer(durationSec) {
            const sampleRate = audioCtx.sampleRate;
            const buffer = audioCtx.createBuffer(1, sampleRate * durationSec, sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < data.length; i++) {
                data[i] = Math.random() * 2 - 1;
            }
            return buffer;
        }

        function playInhaleAndSubBass() {
            if (!audioCtx || isMuted || hasStarted) return;
            hasStarted = true;
            const now = audioCtx.currentTime;

            // 1. Sub-bass cinematográfico de entrada
            const sub = audioCtx.createOscillator();
            const subGain = audioCtx.createGain();
            sub.type = "sine";
            sub.frequency.setValueAtTime(95, now);
            sub.frequency.exponentialRampToValueAtTime(38, now + 1.8);
            subGain.gain.setValueAtTime(0.001, now);
            subGain.gain.linearRampToValueAtTime(0.28, now + 0.18);
            subGain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
            sub.connect(subGain).connect(audioCtx.destination);
            sub.start(now);
            sub.stop(now + 2.25);

            // 2. Sonido de aspiración + chisporroteo sutil de resistencia
            const noise = audioCtx.createBufferSource();
            noise.buffer = createNoiseBuffer(2.0);
            const filter = audioCtx.createBiquadFilter();
            filter.type = "bandpass";
            filter.Q.value = 1.8;
            filter.frequency.setValueAtTime(380, now);
            filter.frequency.exponentialRampToValueAtTime(1600, now + 1.6);

            const nGain = audioCtx.createGain();
            nGain.gain.setValueAtTime(0.001, now);
            nGain.gain.linearRampToValueAtTime(0.11, now + 0.4);
            nGain.gain.exponentialRampToValueAtTime(0.001, now + 1.9);

            noise.connect(filter).connect(nGain).connect(audioCtx.destination);
            noise.start(now);
            noise.stop(now + 1.95);
        }

        function playExhaleWhooshAndChord() {
            if (!audioCtx || isMuted || exhalePlayed) return;
            exhalePlayed = true;
            const now = audioCtx.currentTime;

            // 1. Exhalación densa de vapor (whoosh paso-bajo descendente)
            const noise = audioCtx.createBufferSource();
            noise.buffer = createNoiseBuffer(2.4);
            const lp = audioCtx.createBiquadFilter();
            lp.type = "lowpass";
            lp.frequency.setValueAtTime(2200, now);
            lp.frequency.exponentialRampToValueAtTime(200, now + 2.1);

            const gain = audioCtx.createGain();
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.linearRampToValueAtTime(0.24, now + 0.2);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 2.3);

            noise.connect(lp).connect(gain).connect(audioCtx.destination);
            noise.start(now);
            noise.stop(now + 2.35);

            // 2. Acorde neón futurista al revelar la tienda
            [220, 277.18, 329.63, 440].forEach((freq, idx) => {
                const osc = audioCtx.createOscillator();
                const oGain = audioCtx.createGain();
                osc.type = idx % 2 === 0 ? "triangle" : "sine";
                osc.frequency.setValueAtTime(freq, now + 0.15);

                const padFilter = audioCtx.createBiquadFilter();
                padFilter.type = "lowpass";
                padFilter.frequency.setValueAtTime(1400, now + 0.15);

                oGain.gain.setValueAtTime(0.001, now + 0.15);
                oGain.gain.linearRampToValueAtTime(0.045, now + 0.45);
                oGain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);

                osc.connect(padFilter).connect(oGain).connect(audioCtx.destination);
                osc.start(now + 0.15);
                osc.stop(now + 2.25);
            });
        }

        return {
            async tryStart() {
                const ok = await ensureContext();
                if (ok && !isMuted) {
                    playInhaleAndSubBass();
                }
                return ok;
            },
            triggerExhale() {
                if (audioCtx && audioCtx.state === "running" && !isMuted) {
                    playExhaleWhooshAndChord();
                }
            },
            toggleMute() {
                isMuted = !isMuted;
                if (!isMuted) {
                    ensureContext().then((ok) => {
                        if (ok && !hasStarted) playInhaleAndSubBass();
                    });
                }
                return isMuted;
            },
            isMuted: () => isMuted
        };
    }

    // 1. ANIMACIÓN DE INTRODUCCIÓN CON VIDEO + NUEVO SONIDO + DISIPACIÓN DE VAPOR
    function initVapeIntro() {
        const overlay = document.getElementById("vape-intro-overlay");
        const sceneLayer = document.getElementById("intro-scene-layer");
        const introVideo = document.getElementById("intro-video");
        const introCanvas = document.getElementById("intro-smoke-canvas");
        const progressBar = document.getElementById("intro-progress-bar");
        const percentText = document.getElementById("intro-percent-text");
        const statusText = document.getElementById("intro-status-text");
        const skipBtn = document.getElementById("intro-skip-btn");
        const soundBtn = document.getElementById("intro-sound-btn");
        const soundIcon = document.getElementById("intro-sound-icon");
        const soundLabel = document.getElementById("intro-sound-label");

        if (!overlay || !introCanvas) return;

        const soundEngine = createCyberVapeSoundEngine();

        function updateSoundButtonUI(active) {
            if (!soundIcon || !soundLabel) return;
            if (active) {
                soundIcon.className = "fas fa-volume-up";
                soundLabel.textContent = "Sonido ON";
            } else {
                soundIcon.className = "fas fa-volume-mute";
                soundLabel.textContent = "Activar sonido";
            }
        }

        // Intentar iniciar sonido automáticamente; si el navegador lo bloquea, activarlo al primer toque
        soundEngine.tryStart().then((ok) => updateSoundButtonUI(ok));

        if (soundBtn) {
            soundBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (!soundEngine.isMuted()) {
                    const muted = soundEngine.toggleMute();
                    updateSoundButtonUI(!muted);
                } else {
                    soundEngine.toggleMute();
                    soundEngine.tryStart().then((ok) => updateSoundButtonUI(ok));
                }
            });
        }

        const ctx = introCanvas.getContext("2d");
        let width = introCanvas.width = window.innerWidth;
        let height = introCanvas.height = window.innerHeight;

        window.addEventListener("resize", () => {
            width = introCanvas.width = window.innerWidth;
            height = introCanvas.height = window.innerHeight;
        });

        const particles = [];
        let phase = "video"; // "video" -> "engulf" -> "dissipate"
        let curtainAlpha = 0;
        let exhaleSoundTriggered = false;

        class SmokeParticle {
            constructor(x, y, dense = false) {
                this.x = x + (Math.random() - 0.5) * (dense ? width * 0.95 : 140);
                this.y = y + (Math.random() - 0.5) * (dense ? height * 0.85 : 50);
                this.vx = (Math.random() - 0.5) * (dense ? 6 : 2.5);
                this.vy = dense ? (Math.random() - 0.6) * 4.5 : -Math.random() * 2.0 - 0.5;
                this.radius = dense ? (130 + Math.random() * 200) : (40 + Math.random() * 60);
                this.maxRadius = this.radius * 2.5;
                this.growth = dense ? (3.2 + Math.random() * 2.4) : (1.2 + Math.random());
                this.alpha = dense ? (0.5 + Math.random() * 0.45) : (0.15 + Math.random() * 0.25);
                this.decay = dense ? (0.005 + Math.random() * 0.004) : (0.004 + Math.random() * 0.003);
                const r = Math.random();
                this.tone = r < 0.45 ? "cyan" : r < 0.7 ? "magenta" : "ice";
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.vx *= 0.985;
                this.vy *= 0.988;
                if (this.radius < this.maxRadius) this.radius += this.growth;
                this.alpha -= this.decay;
            }

            draw(ctx) {
                if (this.alpha <= 0) return;
                const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
                if (this.tone === "cyan") {
                    grad.addColorStop(0, `rgba(145, 240, 255, ${Math.min(0.92, this.alpha * 0.85)})`);
                    grad.addColorStop(0.5, `rgba(0, 210, 255, ${this.alpha * 0.45})`);
                    grad.addColorStop(1, "rgba(4, 6, 12, 0)");
                } else if (this.tone === "magenta") {
                    grad.addColorStop(0, `rgba(232, 150, 255, ${Math.min(0.85, this.alpha * 0.75)})`);
                    grad.addColorStop(0.5, `rgba(217, 70, 239, ${this.alpha * 0.35})`);
                    grad.addColorStop(1, "rgba(4, 6, 12, 0)");
                } else {
                    grad.addColorStop(0, `rgba(242, 253, 255, ${Math.min(0.95, this.alpha * 0.88)})`);
                    grad.addColorStop(0.6, `rgba(190, 240, 255, ${this.alpha * 0.45})`);
                    grad.addColorStop(1, "rgba(4, 6, 12, 0)");
                }
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        let isRunning = true;
        function animate() {
            if (!isRunning) return;
            ctx.clearRect(0, 0, width, height);

            if (curtainAlpha > 0.01) {
                const veilGrad = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, Math.max(width, height));
                veilGrad.addColorStop(0, `rgba(225, 250, 255, ${curtainAlpha * 0.92})`);
                veilGrad.addColorStop(0.6, `rgba(155, 232, 252, ${curtainAlpha * 0.8})`);
                veilGrad.addColorStop(1, `rgba(12, 26, 48, ${curtainAlpha * 0.88})`);
                ctx.fillStyle = veilGrad;
                ctx.fillRect(0, 0, width, height);

                if (phase === "dissipate") curtainAlpha *= 0.91;
            }

            for (let i = particles.length - 1; i >= 0; i--) {
                particles[i].update();
                particles[i].draw(ctx);
                if (particles[i].alpha <= 0) particles.splice(i, 1);
            }
            requestAnimationFrame(animate);
        }
        animate();

        let finished = false;
        let transitionStarted = false;

        function updateProgressUI(pct) {
            const rounded = Math.min(100, Math.max(0, Math.round(pct)));
            if (progressBar) progressBar.style.width = `${rounded}%`;
            if (percentText) percentText.textContent = `${rounded}%`;
            if (statusText) {
                let text = "Iniciando atmósfera VaporAle...";
                if (rounded > 40 && rounded <= 82) text = "Exhalando vapor...";
                else if (rounded > 82 && rounded < 100) text = "Cubriendo pantalla...";
                else if (rounded >= 100) text = "¡Bienvenido a VaporAle!";
                statusText.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span> ${text}`;
            }
        }

        function triggerFullScreenVaporTransition() {
            if (transitionStarted || finished) return;
            transitionStarted = true;
            phase = "engulf";
            soundEngine.triggerExhale();

            for (let i = 0; i < 40; i++) {
                particles.push(new SmokeParticle(width / 2, height / 2, true));
            }

            const fillTimer = setInterval(() => {
                curtainAlpha = Math.min(1, curtainAlpha + 0.14);
                if (curtainAlpha >= 0.96) {
                    clearInterval(fillTimer);
                    if (sceneLayer) sceneLayer.classList.add("hidden-by-smoke");
                    phase = "dissipate";
                    setTimeout(finishIntro, 700);
                }
            }, 38);
        }

        function finishIntro() {
            if (finished) return;
            finished = true;
            if (sceneLayer) sceneLayer.classList.add("hidden-by-smoke");
            if (introVideo) introVideo.pause();
            overlay.classList.add("fade-out");
            setTimeout(() => {
                isRunning = false;
                overlay.remove();
                initHeroSmoke();
            }, 850);
        }

        if (introVideo) {
            // Forzar muted para garantizar autoplay sin bloqueo
            introVideo.muted = true;

            introVideo.addEventListener("timeupdate", () => {
                if (!introVideo.duration || transitionStarted) return;
                const pct = (introVideo.currentTime / introVideo.duration) * 100;
                updateProgressUI(pct);

                if (pct >= 45 && !exhaleSoundTriggered) {
                    exhaleSoundTriggered = true;
                    soundEngine.triggerExhale();
                }
                if (pct >= 90) {
                    updateProgressUI(100);
                    triggerFullScreenVaporTransition();
                }
            });

            introVideo.addEventListener("ended", () => {
                updateProgressUI(100);
                triggerFullScreenVaporTransition();
            });

            // Fallback si el video falla o tarda demasiado
            introVideo.addEventListener("error", () => {
                updateProgressUI(100);
                triggerFullScreenVaporTransition();
            });

            introVideo.play().catch(() => {
                // Si autoplay del video falla en algún dispositivo, salir limpiamente
                setTimeout(finishIntro, 1500);
            });
        } else {
            setTimeout(finishIntro, 2000);
        }

        // Activar sonido si el usuario toca la pantalla durante la intro, o saltar con el botón
        overlay.addEventListener("click", () => {
            soundEngine.tryStart().then((ok) => updateSoundButtonUI(ok));
        });

        if (skipBtn) {
            skipBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                finishIntro();
            });
        }
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !finished) finishIntro();
        }, { once: true });
    }

    // 2. VAPOR AMBIENTAL EN EL HERO BANNER
    function initHeroSmoke() {
        const canvas = document.getElementById("hero-smoke-canvas");
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        let width = canvas.width = canvas.parentElement.offsetWidth;
        let height = canvas.height = canvas.parentElement.offsetHeight;

        window.addEventListener("resize", () => {
            if (canvas.parentElement) {
                width = canvas.width = canvas.parentElement.offsetWidth;
                height = canvas.height = canvas.parentElement.offsetHeight;
            }
        });

        const ambientParticles = [];
        const maxParticles = 20;

        class AmbientSmoke {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * width;
                this.y = height + 40;
                this.vx = (Math.random() - 0.5) * 0.8;
                this.vy = -Math.random() * 0.9 - 0.3;
                this.radius = 60 + Math.random() * 80;
                this.growth = 0.3 + Math.random() * 0.4;
                this.alpha = 0.08 + Math.random() * 0.14;
                this.decay = 0.0008 + Math.random() * 0.0006;
                this.isCyan = Math.random() > 0.4;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;
                this.radius += this.growth;
                this.alpha -= this.decay;
                if (this.alpha <= 0 || this.y < -this.radius) {
                    this.reset();
                }
            }

            draw(ctx) {
                ctx.save();
                const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
                if (this.isCyan) {
                    grad.addColorStop(0, `rgba(0, 210, 255, ${this.alpha * 0.7})`);
                    grad.addColorStop(0.6, `rgba(0, 114, 206, ${this.alpha * 0.25})`);
                    grad.addColorStop(1, 'transparent');
                } else {
                    grad.addColorStop(0, `rgba(235, 255, 255, ${this.alpha * 0.5})`);
                    grad.addColorStop(0.6, `rgba(180, 240, 255, ${this.alpha * 0.15})`);
                    grad.addColorStop(1, 'transparent');
                }

                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        for (let i = 0; i < maxParticles; i++) {
            const p = new AmbientSmoke();
            p.y = Math.random() * height; // Distribuir inicialmente
            ambientParticles.push(p);
        }

        // Interacción sutil con el mouse
        let mouseX = -999;
        let mouseY = -999;
        canvas.parentElement.addEventListener("mousemove", (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;

            // Generar bocanada suave cerca del mouse
            if (ambientParticles.length < maxParticles + 4 && Math.random() > 0.7) {
                const puff = new AmbientSmoke();
                puff.x = mouseX + (Math.random() - 0.5) * 30;
                puff.y = mouseY + (Math.random() - 0.5) * 30;
                puff.vy = -Math.random() * 1.2 - 0.4;
                ambientParticles.push(puff);
            }
        });

        function animateAmbient() {
            ctx.clearRect(0, 0, width, height);

            ambientParticles.forEach(p => {
                p.update();
                p.draw(ctx);
            });

            requestAnimationFrame(animateAmbient);
        }

        animateAmbient();
    }

    document.addEventListener("DOMContentLoaded", () => {
        initVapeIntro();
    });
})();
