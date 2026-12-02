/* =========================================================
   Nithik's 2nd Birthday — Main Interactive Controller
   Wires the 3D Folding Birthday Card, 3D World, Audio Engine,
   Interactive Video Timeline, Photo Lightbox, Live Video
   Cinema, Mic Candle-Blow Detector, Wish Personalizer, and
   Built-in Video Recorder!
   ========================================================= */
(function () {
  const DEFAULT_WISH = {
    title: 'Dear Nithik Prabu,',
    body: 'Watching you grow over these two wondrous years has been the greatest gift of our lives. May your days always sparkle with laughter, fearless adventures, sweet surprises, and boundless blessings. Happy 2nd Birthday, our little prince!',
    sign: '— With Endless Love, Your Whole Family 💛'
  };

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r < 10 ? '0' : ''}${r}`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const memories = window.NITHIK_MEMORIES || [];
    const totalDuration = window.BIRTHDAY_TOTAL_DURATION || 75;

    // DOM Elements
    const canvas = document.getElementById('stage-canvas');
    const coverOverlay = document.getElementById('card-cover-overlay');
    const cardScene = document.getElementById('card-3d-scene');
    const birthdayCard = document.getElementById('birthday-card-3d');
    const foilSheen = document.getElementById('foil-sheen');
    const coverHeroImg = document.getElementById('cover-hero-img');
    const coverInsideWish = document.getElementById('cover-inside-wish');
    const coverInsideSign = document.getElementById('cover-inside-sign');

    const hud = document.getElementById('hud');
    const hudChapterLabel = document.getElementById('hud-chapter-label');
    const cinemaCaptionWrap = document.getElementById('cinema-caption-wrap');
    const captionEl = document.getElementById('story-caption');
    const captionKicker = document.getElementById('caption-kicker');
    const captionTitle = document.getElementById('caption-title');
    const captionText = document.getElementById('caption-text');
    const actionHint = document.getElementById('action-hint');

    const btnOpenMovie = document.getElementById('btn-open-movie');
    const btnOpenExplore = document.getElementById('btn-open-explore');
    const btnCoverVideos = document.getElementById('btn-cover-videos');
    const btnCloseCard = document.getElementById('btn-close-card');

    const btnMusic = document.getElementById('btn-music');
    const btnFireworks = document.getElementById('btn-fireworks');
    const btnVideos = document.getElementById('btn-videos');
    const btnWish = document.getElementById('btn-wish');
    const btnRecord = document.getElementById('btn-record');
    const recordLabel = document.getElementById('record-label');
    const recordingBanner = document.getElementById('recording-banner');
    const recTimerEl = document.getElementById('rec-timer');
    const btnStopRecInline = document.getElementById('btn-stop-record-inline');

    const btnPlayPause = document.getElementById('btn-play-pause');
    const playIcon = document.getElementById('play-icon');
    const chapterPills = Array.from(document.querySelectorAll('.ch-pill'));
    const scrubber = document.getElementById('timeline-scrubber');
    const timeCurrent = document.getElementById('time-current');
    const timeTotal = document.getElementById('time-total');
    const btnResetCamera = document.getElementById('btn-reset-camera');

    const cakeControls = document.getElementById('cake-controls');
    const btnBlowCandle = document.getElementById('btn-blow-candle');
    const btnMicBlow = document.getElementById('btn-mic-blow');
    const btnRelightCandle = document.getElementById('btn-relight-candle');

    const wishPlaque = document.getElementById('wish-plaque');
    const plaqueTitle = document.getElementById('plaque-title');
    const plaqueBody = document.getElementById('plaque-body');
    const plaqueSign = document.getElementById('plaque-sign');
    const btnClosePlaque = document.getElementById('btn-close-plaque');
    const btnPlaqueLike = document.getElementById('btn-plaque-like');
    const btnPlaqueRelight = document.getElementById('btn-plaque-relight');
    const btnPlaqueFireworks = document.getElementById('btn-plaque-fireworks');

    // Live Likes, Views & Guestbook Elements
    const API_BASE = 'https://nithik-birthday-api.dprabu73.workers.dev';
    const btnCoverLike = document.getElementById('btn-cover-like');
    const btnHudLike = document.getElementById('btn-hud-like');
    const btnModalLike = document.getElementById('btn-modal-like');
    const btnCoverGuestbook = document.getElementById('btn-cover-guestbook');
    const btnGuestbook = document.getElementById('btn-guestbook');
    const guestbookModal = document.getElementById('guestbook-modal');
    const btnCloseGuestbook = document.getElementById('btn-close-guestbook');
    const btnRefreshStats = document.getElementById('btn-refresh-stats');
    const guestbookForm = document.getElementById('guestbook-form');
    const gbName = document.getElementById('gb-name');
    const gbMessage = document.getElementById('gb-message');
    const btnGbSubmit = document.getElementById('btn-gb-submit');
    const guestbookList = document.getElementById('guestbook-list');

    const photoModal = document.getElementById('photo-modal');
    const modalPhotoImg = document.getElementById('modal-photo-img');
    const modalPhotoChapter = document.getElementById('modal-photo-chapter');
    const modalPhotoTitle = document.getElementById('modal-photo-title');
    const modalPhotoCaption = document.getElementById('modal-photo-caption');
    const photoCounter = document.getElementById('photo-counter');
    const btnClosePhoto = document.getElementById('btn-close-photo');
    const btnPrevPhoto = document.getElementById('btn-prev-photo');
    const btnNextPhoto = document.getElementById('btn-next-photo');

    const videoModal = document.getElementById('video-modal');
    const btnCloseVideo = document.getElementById('btn-close-video');
    const vid1 = document.getElementById('vid-1');
    const vid2 = document.getElementById('vid-2');

    const wishModal = document.getElementById('wish-modal');
    const btnCloseWish = document.getElementById('btn-close-wish');
    const wishForm = document.getElementById('wish-form');
    const inputWishTitle = document.getElementById('input-wish-title');
    const inputWishBody = document.getElementById('input-wish-body');
    const inputWishSign = document.getElementById('input-wish-sign');
    const btnCopyLink = document.getElementById('btn-copy-link');

    const toastEl = document.getElementById('toast');

    timeTotal.textContent = formatTime(totalDuration);

    // Populate cover hero portrait from bundled Data URL
    const heroMem = memories.find((m) => m.id === 'hero');
    if (heroMem && coverHeroImg) {
      coverHeroImg.src = heroMem.src;
    }

    // =========================================================
    // TOAST HELPER
    // =========================================================
    let toastTimer = null;
    function showToast(msg, ms = 3000) {
      toastEl.textContent = msg;
      toastEl.classList.remove('hidden');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toastEl.classList.add('hidden'), ms);
    }

    // =========================================================
    // WISH PERSONALIZATION (URL HASH + LOCALSTORAGE)
    // =========================================================
    let currentWish = Object.assign({}, DEFAULT_WISH);

    function loadWish() {
      try {
        if (window.location.hash && window.location.hash.startsWith('#wish=')) {
          const decoded = JSON.parse(decodeURIComponent(atob(window.location.hash.slice(6))));
          if (decoded && decoded.body) {
            currentWish = Object.assign({}, DEFAULT_WISH, decoded);
            return;
          }
        }
        const saved = localStorage.getItem('nithik_2nd_bday_wish');
        if (saved) {
          currentWish = Object.assign({}, DEFAULT_WISH, JSON.parse(saved));
        }
      } catch (e) {}
    }

    function applyWishToUI() {
      plaqueTitle.textContent = currentWish.title;
      plaqueBody.textContent = currentWish.body;
      plaqueSign.textContent = currentWish.sign;
      coverInsideWish.textContent = currentWish.body;
      coverInsideSign.textContent = currentWish.sign;
      inputWishTitle.value = currentWish.title;
      inputWishBody.value = currentWish.body;
      inputWishSign.value = currentWish.sign;
    }

    loadWish();
    applyWishToUI();

    // =========================================================
    // AUDIO & 3D WORLD INITIALIZATION
    // =========================================================
    const audio = new window.BirthdayAudioEngine();
    let currentPhotoIdx = 0;
    let isScrubbing = false;
    let activeChapterInfo = (window.BIRTHDAY_CHAPTERS && window.BIRTHDAY_CHAPTERS[0]) || {
      index: 0, title: 'The Little Prince Turns Two', text: ''
    };

    const world = new window.BirthdayWorld3D(canvas, {
      onChapterChange(ch) {
        activeChapterInfo = ch;
        updateChapterUI(ch);
      },
      onTimeUpdate(t, dur) {
        if (!isScrubbing) {
          scrubber.value = Math.round((t / dur) * 1000);
        }
        timeCurrent.textContent = formatTime(t);
      },
      onMovieEnd() {
        syncPlayIcon(false);
        if (world.candleLit) {
          showToast('🎂 Tap the glowing "2" candle to make Nithik’s birthday wish!', 4200);
        }
        if (isRecording) {
          setTimeout(() => stopRecording(), 2000);
        }
      },
      onBalloonPop() {
        audio.playBalloonPop();
      },
      onFireworkSound() {
        audio.playFireworkBurst();
      },
      onPhotoClick(mem) {
        audio.playFrameClick();
        const idx = memories.findIndex((m) => m.id === mem.id);
        openPhotoModal(idx >= 0 ? idx : 0);
      },
      onCakeClick() {
        handleBlowCandle();
      },
      onVideoPortalClick() {
        audio.playFrameClick();
        openVideoModal();
      }
    });

    function syncPlayIcon(playing) {
      playIcon.textContent = playing ? '⏸' : '▶';
    }

    function syncMusicButton(playing) {
      btnMusic.classList.toggle('active', playing);
      btnMusic.querySelector('.icon').textContent = playing ? '🎵' : '🔇';
    }

    function updateChapterUI(ch) {
      hudChapterLabel.textContent = `Chapter ${ch.index + 1} • ${ch.title}`;
      chapterPills.forEach((pill, i) => pill.classList.toggle('active', i === ch.index));

      captionEl.classList.add('swapping');
      setTimeout(() => {
        captionKicker.textContent = ch.kicker;
        captionTitle.textContent = ch.title;
        captionText.textContent = ch.text;
        if (ch.hint) {
          actionHint.textContent = ch.hint;
          actionHint.classList.remove('hidden');
        } else {
          actionHint.classList.add('hidden');
        }
        captionEl.classList.remove('swapping');
      }, 220);

      // Show interactive Cake Wish Controls in Chapter 5!
      const isCakeChapter = ch.index === 4;
      cakeControls.classList.toggle('hidden', !isCakeChapter);
      if (!isCakeChapter) {
        wishPlaque.classList.add('hidden');
        cinemaCaptionWrap.classList.remove('tucked');
        stopMicBlow();
      }
    }

    // =========================================================
    // ACT 0: 3D FOLDING CARD PARALLAX TILT & OPENING SEQUENCE
    // =========================================================
    cardScene.addEventListener('mousemove', (e) => {
      if (birthdayCard.classList.contains('is-open')) return;
      const rect = cardScene.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      birthdayCard.style.transform = `rotateY(${nx * 24}deg) rotateX(${-ny * 18}deg)`;
      foilSheen.style.transform = `translate(${nx * 46}px, ${ny * 36}px)`;
    });

    cardScene.addEventListener('mouseleave', () => {
      if (birthdayCard.classList.contains('is-open')) return;
      birthdayCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
      foilSheen.style.transform = 'translate(0px, 0px)';
    });

    function openBirthdayExperience(autoPlayMovie) {
      if (coverOverlay.classList.contains('opening')) return;
      coverOverlay.classList.add('opening');
      birthdayCard.style.transform = '';
      birthdayCard.classList.add('is-open');

      audio.playCardOpen();
      setTimeout(() => {
        audio.startMusic();
        syncMusicButton(true);
      }, 650);

      // Pause briefly to admire the unfolded inside dedication page, then dive into 3D!
      setTimeout(() => {
        world.openCard(autoPlayMovie);
        syncPlayIcon(autoPlayMovie);
        updateChapterUI(window.BIRTHDAY_CHAPTERS[0]);
        coverOverlay.classList.add('faded-out');
        hud.classList.remove('hidden');
      }, 1150);

      setTimeout(() => {
        coverOverlay.classList.add('hidden');
      }, 2050);
    }

    function closeBackToCover() {
      stopMicBlow();
      if (isRecording) stopRecording();
      world.closeCard();
      audio.stopMusic();
      syncMusicButton(false);
      wishPlaque.classList.add('hidden');
      cinemaCaptionWrap.classList.remove('tucked');
      hud.classList.add('hidden');

      coverOverlay.classList.remove('hidden', 'opening', 'faded-out');
      birthdayCard.classList.remove('is-open');
      birthdayCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    }

    btnOpenMovie.addEventListener('click', () => openBirthdayExperience(true));
    btnOpenExplore.addEventListener('click', () => openBirthdayExperience(false));
    btnCoverVideos.addEventListener('click', () => openVideoModal());
    btnCloseCard.addEventListener('click', closeBackToCover);

    // =========================================================
    // HUD TOOLBAR & TIMELINE HANDLERS
    // =========================================================
    btnMusic.addEventListener('click', () => {
      const playing = audio.toggleMusic();
      syncMusicButton(playing);
      showToast(playing ? '🎵 Birthday music on' : '🔇 Birthday music paused', 1800);
    });

    btnFireworks.addEventListener('click', () => {
      world.launchFireworkShow(6);
      world.spawnConfettiShower(120);
      showToast('🎇 Happy 2nd Birthday, Nithik Prabu!', 2200);
    });

    btnVideos.addEventListener('click', () => openVideoModal());
    btnWish.addEventListener('click', () => openWishModal());

    btnPlayPause.addEventListener('click', () => {
      const nextState = !world.isPlayingMovie;
      world.setPlaying(nextState);
      syncPlayIcon(nextState);
    });

    chapterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const chIdx = Number(pill.dataset.chapter);
        world.jumpToChapter(chIdx);
        scrubber.value = Math.round((world.movieTime / totalDuration) * 1000);
        timeCurrent.textContent = formatTime(world.movieTime);
      });
    });

    scrubber.addEventListener('input', () => {
      isScrubbing = true;
      const targetSec = (Number(scrubber.value) / 1000) * totalDuration;
      world.seekToTime(targetSec);
      timeCurrent.textContent = formatTime(targetSec);
    });
    scrubber.addEventListener('change', () => {
      isScrubbing = false;
    });

    btnResetCamera.addEventListener('click', () => {
      world.resetOrbit();
      showToast('🎯 Camera recentered', 1500);
    });

    // =========================================================
    // CHAPTER 5: CANDLE BLOW-OUT + MIC DETECTOR + WISH PLAQUE
    // =========================================================
    function handleBlowCandle() {
      if (!world.candleLit) {
        world.launchFireworkShow(5);
        wishPlaque.classList.remove('hidden');
        cinemaCaptionWrap.classList.add('tucked');
        return;
      }
      const blown = world.blowOutCandle();
      if (blown) {
        stopMicBlow();
        audio.playBlowCandle();
        btnBlowCandle.classList.add('hidden');
        btnMicBlow.classList.add('hidden');
        btnRelightCandle.classList.remove('hidden');
        showToast('✨ Wish made! Happy 2nd Birthday, Nithik Prabu! 🎉', 3800);
        setTimeout(() => {
          if (world.isCardOpen) {
            wishPlaque.classList.remove('hidden');
            cinemaCaptionWrap.classList.add('tucked');
          }
        }, 1050);
      }
    }

    function handleRelightCandle() {
      world.relightCandle();
      wishPlaque.classList.add('hidden');
      cinemaCaptionWrap.classList.remove('tucked');
      btnBlowCandle.classList.remove('hidden');
      btnMicBlow.classList.remove('hidden');
      btnRelightCandle.classList.add('hidden');
      showToast('🔥 Candle relit — ready for another wish!', 2200);
    }

    btnBlowCandle.addEventListener('click', handleBlowCandle);
    btnRelightCandle.addEventListener('click', handleRelightCandle);
    btnPlaqueRelight.addEventListener('click', handleRelightCandle);
    btnPlaqueFireworks.addEventListener('click', () => {
      world.launchFireworkShow(6);
      world.spawnConfettiShower(150);
    });
    btnPlaqueLike.addEventListener('click', (e) => handleLikeToggle(e, true));
    btnClosePlaque.addEventListener('click', () => {
      wishPlaque.classList.add('hidden');
      cinemaCaptionWrap.classList.remove('tucked');
    });

    // Optional Microphone Breath Detector for Blowing Out the 3D Candle!
    let micStream = null;
    let micCtx = null;
    let micRaf = null;
    let blowFrames = 0;

    function stopMicBlow() {
      if (micRaf) cancelAnimationFrame(micRaf);
      micRaf = null;
      if (micStream) {
        micStream.getTracks().forEach((tr) => tr.stop());
        micStream = null;
      }
      if (micCtx) {
        try { micCtx.close(); } catch (e) {}
        micCtx = null;
      }
      blowFrames = 0;
      btnMicBlow.classList.remove('listening');
      btnMicBlow.innerHTML = '<span>🎤</span> Blow via Mic';
    }

    btnMicBlow.addEventListener('click', async () => {
      if (micStream) {
        stopMicBlow();
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        showToast('Microphone is not supported in this browser — tap the cake instead!', 3200);
        return;
      }
      try {
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        micCtx = new AudioCtx();
        const source = micCtx.createMediaStreamSource(micStream);
        const analyser = micCtx.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);

        const data = new Uint8Array(analyser.frequencyBinCount);
        btnMicBlow.classList.add('listening');
        btnMicBlow.innerHTML = '<span>🌬️</span> Listening… Blow Now!';
        showToast('🎤 Blow gently toward your microphone!', 3000);

        const monitor = () => {
          if (!micStream || !world.candleLit) {
            stopMicBlow();
            return;
          }
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 0; i < 32; i++) sum += data[i];
          const avg = sum / 32;
          if (avg > 78) {
            blowFrames++;
            if (blowFrames > 7) {
              handleBlowCandle();
              return;
            }
          } else {
            blowFrames = Math.max(0, blowFrames - 1);
          }
          micRaf = requestAnimationFrame(monitor);
        };
        monitor();
      } catch (err) {
        showToast('Mic permission declined — tap the candle button to blow it out!', 3200);
        stopMicBlow();
      }
    });

    // =========================================================
    // PHOTO LIGHTBOX MODAL
    // =========================================================
    function openPhotoModal(idx) {
      if (!memories.length) return;
      currentPhotoIdx = (idx + memories.length) % memories.length;
      const m = memories[currentPhotoIdx];
      modalPhotoImg.src = m.src;
      modalPhotoTitle.textContent = m.title;
      modalPhotoCaption.textContent = m.caption;
      const chNames = {
        1: 'ROYAL CENTERPIECE',
        2: 'CHAPTER II • TINY MIRACLE',
        3: 'CHAPTER III • FAMILY LOVE',
        4: 'CHAPTER IV • LITTLE ROCKSTAR'
      };
      modalPhotoChapter.textContent = chNames[m.chapter] || 'MEMORY GALLERY';
      photoCounter.textContent = `${currentPhotoIdx + 1} / ${memories.length}`;
      photoModal.classList.remove('hidden');
    }

    function closePhotoModal() {
      photoModal.classList.add('hidden');
    }

    btnClosePhoto.addEventListener('click', closePhotoModal);
    btnPrevPhoto.addEventListener('click', () => openPhotoModal(currentPhotoIdx - 1));
    btnNextPhoto.addEventListener('click', () => openPhotoModal(currentPhotoIdx + 1));
    photoModal.addEventListener('click', (e) => {
      if (e.target === photoModal) closePhotoModal();
    });

    // =========================================================
    // LIVE VIDEO CINEMA MODAL
    // =========================================================
    function openVideoModal() {
      // Lazy-attach video sources so page load has zero aborted background requests
      if (!vid1.getAttribute('src') && vid1.dataset.src) vid1.src = vid1.dataset.src;
      if (!vid2.getAttribute('src') && vid2.dataset.src) vid2.src = vid2.dataset.src;
      videoModal.classList.remove('hidden');
      audio.setDucked(true);
    }

    function closeVideoModal() {
      vid1.pause();
      vid2.pause();
      videoModal.classList.add('hidden');
      audio.setDucked(false);
    }

    vid1.addEventListener('play', () => { vid2.pause(); audio.setDucked(true); });
    vid2.addEventListener('play', () => { vid1.pause(); audio.setDucked(true); });
    btnCloseVideo.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });

    // =========================================================
    // PERSONALIZE WISH MODAL
    // =========================================================
    function openWishModal() {
      applyWishToUI();
      wishModal.classList.remove('hidden');
    }

    function closeWishModal() {
      wishModal.classList.add('hidden');
    }

    btnCloseWish.addEventListener('click', closeWishModal);
    wishModal.addEventListener('click', (e) => {
      if (e.target === wishModal) closeWishModal();
    });

    wishForm.addEventListener('submit', (e) => {
      e.preventDefault();
      currentWish = {
        title: inputWishTitle.value.trim() || DEFAULT_WISH.title,
        body: inputWishBody.value.trim() || DEFAULT_WISH.body,
        sign: inputWishSign.value.trim() || DEFAULT_WISH.sign
      };
      try {
        localStorage.setItem('nithik_2nd_bday_wish', JSON.stringify(currentWish));
      } catch (err) {}
      applyWishToUI();
      closeWishModal();
      showToast('✨ Birthday wish updated!', 2400);
    });

    btnCopyLink.addEventListener('click', () => {
      const payload = {
        title: inputWishTitle.value.trim() || DEFAULT_WISH.title,
        body: inputWishBody.value.trim() || DEFAULT_WISH.body,
        sign: inputWishSign.value.trim() || DEFAULT_WISH.sign
      };
      const encoded = btoa(encodeURIComponent(JSON.stringify(payload)));
      const url = `${window.location.href.split('#')[0]}#wish=${encoded}`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(
          () => showToast('🔗 Custom birthday card link copied!', 2800),
          () => showToast('Saved! Share this page URL with your custom wish.', 2800)
        );
      } else {
        window.location.hash = `wish=${encoded}`;
        showToast('🔗 Updated URL with your custom wish!', 2800);
      }
    });

    // =========================================================
    // BUILT-IN VIDEO RECORDER (1280x720 + CAPTIONS + MUSIC -> .webm)
    // =========================================================
    let isRecording = false;
    let mediaRecorder = null;
    let recChunks = [];
    let recCanvas = null;
    let recCtx = null;
    let recRaf = null;
    let recStartTime = 0;
    let recClockInterval = null;

    function startRecording() {
      if (!window.MediaRecorder) {
        showToast('Video recording is not supported in this browser.', 3200);
        return;
      }
      recCanvas = document.createElement('canvas');
      recCanvas.width = 1280;
      recCanvas.height = 720;
      recCtx = recCanvas.getContext('2d');

      // Start clean playback from current view (or rewind if at end)
      if (!world.isPlayingMovie) {
        if (world.movieTime >= totalDuration - 1) world.seekToTime(0);
        world.setPlaying(true);
        syncPlayIcon(true);
      }
      if (!audio.isPlaying) {
        audio.startMusic();
        syncMusicButton(true);
      }

      const drawRecFrame = () => {
        if (!isRecording) return;
        // Draw 3D WebGL stage scaled cleanly with aspect-cover onto 1280x720
        const sw = canvas.width;
        const sh = canvas.height;
        const srcAspect = sw / Math.max(1, sh);
        const dstAspect = 1280 / 720;
        let sx = 0, sy = 0, cw = sw, ch = sh;
        if (srcAspect > dstAspect) {
          cw = sh * dstAspect;
          sx = (sw - cw) / 2;
        } else {
          ch = sw / dstAspect;
          sy = (sh - ch) / 2;
        }
        recCtx.drawImage(canvas, sx, sy, cw, ch, 0, 0, 1280, 720);

        // Subtle broadcast-grade bottom gradient & golden title overlay
        const g = recCtx.createLinearGradient(0, 560, 0, 720);
        g.addColorStop(0, 'rgba(6, 13, 30, 0)');
        g.addColorStop(1, 'rgba(6, 13, 30, 0.78)');
        recCtx.fillStyle = g;
        recCtx.fillRect(0, 560, 1280, 160);

        // Top-left gold watermark badge
        recCtx.fillStyle = 'rgba(255, 243, 196, 0.92)';
        recCtx.font = 'bold 20px Georgia, serif';
        recCtx.textAlign = 'left';
        recCtx.fillText('👑 Nithik Prabu • Happy 2nd Birthday', 36, 48);

        // Centered chapter title & subtitle
        recCtx.textAlign = 'center';
        recCtx.fillStyle = '#ffd978';
        recCtx.font = 'bold 30px Georgia, serif';
        recCtx.fillText(activeChapterInfo.title || 'Happy 2nd Birthday, Nithik Prabu!', 640, 650);
        recCtx.fillStyle = 'rgba(240, 245, 255, 0.92)';
        recCtx.font = '18px sans-serif';
        recCtx.fillText(activeChapterInfo.text || '', 640, 686, 1080);

        recRaf = requestAnimationFrame(drawRecFrame);
      };

      isRecording = true;
      drawRecFrame();

      const videoStream = recCanvas.captureStream(30);
      const audioStream = audio.getAudioStream();
      const tracks = [...videoStream.getVideoTracks()];
      if (audioStream) {
        audioStream.getAudioTracks().forEach((tr) => tracks.push(tr));
      }
      const combined = new MediaStream(tracks);

      const mimeTypes = [
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm'
      ];
      const chosenMime = mimeTypes.find((m) => MediaRecorder.isTypeSupported(m)) || '';

      recChunks = [];
      mediaRecorder = new MediaRecorder(combined, chosenMime ? { mimeType: chosenMime, videoBitsPerSecond: 4500000 } : undefined);
      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) recChunks.push(ev.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Nithik-Prabu-2nd-Birthday-3D.webm';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        showToast('🎥 Video saved: Nithik-Prabu-2nd-Birthday-3D.webm!', 4000);
      };

      mediaRecorder.start(250);
      recStartTime = Date.now();
      btnRecord.classList.add('recording');
      recordLabel.textContent = 'Stop Rec';
      recordingBanner.classList.remove('hidden');
      recTimerEl.textContent = '0:00';
      recClockInterval = setInterval(() => {
        recTimerEl.textContent = formatTime((Date.now() - recStartTime) / 1000);
      }, 500);
      showToast('🎥 Recording 3D birthday video with music… Click Stop anytime to save!', 3200);
    }

    function stopRecording() {
      if (!isRecording) return;
      isRecording = false;
      if (recRaf) cancelAnimationFrame(recRaf);
      if (recClockInterval) clearInterval(recClockInterval);
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
      }
      btnRecord.classList.remove('recording');
      recordLabel.textContent = 'Record Video';
      recordingBanner.classList.add('hidden');
    }

    btnRecord.addEventListener('click', () => {
      if (isRecording) stopRecording();
      else startRecording();
    });
    btnStopRecInline.addEventListener('click', stopRecording);

    // =========================================================
    // LIVE LIKES, VIEWS & BIRTHDAY WISHES GUESTBOOK (CLOUDFLARE KV)
    // =========================================================
    function getDeviceId() {
      const key = 'nithik_bday_device_id';
      try {
        let id = localStorage.getItem(key);
        if (!id) {
          id = (window.crypto && crypto.randomUUID)
            ? crypto.randomUUID()
            : 'dev-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
          localStorage.setItem(key, id);
        }
        return id;
      } catch (e) {
        return 'dev-ephemeral-' + Date.now();
      }
    }

    const deviceId = getDeviceId();
    const liveState = {
      likes: 0,
      views: 0,
      wishesCount: 0,
      liked: false,
      wishes: [],
      busy: false
    };

    try {
      if (localStorage.getItem('nithik_bday_liked') === '1') {
        liveState.liked = true;
      }
    } catch (e) {}

    function spawnFloatingHearts(anchorEl) {
      let x = window.innerWidth / 2;
      let y = window.innerHeight * 0.55;
      if (anchorEl && anchorEl.getBoundingClientRect) {
        const r = anchorEl.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      const icons = ['❤️', '💛', '💖', '✨', '🎂', '❤️'];
      for (let i = 0; i < 11; i++) {
        const span = document.createElement('span');
        span.className = 'floating-heart';
        span.textContent = icons[i % icons.length];
        const dx = (Math.random() - 0.5) * 140;
        const rot = (Math.random() - 0.5) * 46;
        span.style.left = `${x + (Math.random() - 0.5) * 32}px`;
        span.style.top = `${y}px`;
        span.style.setProperty('--dx', `${dx}px`);
        span.style.setProperty('--rot', `${rot}deg`);
        span.style.animationDelay = `${i * 40}ms`;
        document.body.appendChild(span);
        setTimeout(() => span.remove(), 1550);
      }
    }

    function formatRelativeTime(ts) {
      const diffSec = Math.max(0, Math.floor((Date.now() - Number(ts || 0)) / 1000));
      if (diffSec < 60) return 'Just now';
      if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
      if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
      return new Date(ts).toLocaleDateString();
    }

    function renderGuestbookList() {
      guestbookList.innerHTML = '';
      if (!liveState.wishes || liveState.wishes.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'gb-empty';
        empty.textContent = 'Be the first to leave a birthday blessing for Nithik! ✨';
        guestbookList.appendChild(empty);
        return;
      }
      liveState.wishes.forEach((w) => {
        const item = document.createElement('div');
        item.className = 'gb-item';

        const head = document.createElement('div');
        head.className = 'gb-item-head';
        const strong = document.createElement('strong');
        strong.textContent = `💛 ${w.name}`;
        const time = document.createElement('span');
        time.textContent = formatRelativeTime(w.at);
        head.appendChild(strong);
        head.appendChild(time);

        const p = document.createElement('p');
        p.textContent = w.message;

        item.appendChild(head);
        item.appendChild(p);
        guestbookList.appendChild(item);
      });
    }

    function syncLiveStatsUI() {
      document.querySelectorAll('[data-like-count]').forEach((el) => {
        el.textContent = String(liveState.likes);
      });
      document.querySelectorAll('[data-view-count]').forEach((el) => {
        el.textContent = String(liveState.views);
      });
      document.querySelectorAll('[data-wish-count]').forEach((el) => {
        el.textContent = String(liveState.wishesCount);
      });

      const heartIcon = liveState.liked ? '❤️' : '🤍';
      [btnCoverLike, btnHudLike, btnModalLike].forEach((btn) => {
        if (!btn) return;
        btn.classList.toggle('is-liked', liveState.liked);
        const ico = btn.querySelector('.heart-ico');
        if (ico) ico.textContent = heartIcon;
      });
      if (btnCoverLike) {
        const txt = btnCoverLike.querySelector('.like-text');
        if (txt) txt.textContent = liveState.liked ? 'Loved!' : 'Like & Bless';
      }
      if (btnModalLike) {
        const txt = btnModalLike.querySelector('.like-text');
        if (txt) txt.textContent = liveState.liked ? 'Loved! Thank you for blessing Nithik ❤️' : 'Tap to Like & Bless Nithik!';
      }
      if (btnPlaqueLike) {
        btnPlaqueLike.textContent = liveState.liked ? '❤️ Loved!' : '❤️ Send Like';
      }
      renderGuestbookList();
    }

    async function fetchLiveStats(silent = true) {
      try {
        const res = await fetch(`${API_BASE}/api/stats?deviceId=${encodeURIComponent(deviceId)}`, {
          cache: 'no-store'
        });
        if (!res.ok) return;
        const data = await res.json();
        liveState.likes = Number(data.likes) || 0;
        liveState.views = Number(data.views) || 0;
        liveState.wishesCount = Number(data.wishesCount) || 0;
        liveState.liked = !!data.liked;
        if (Array.isArray(data.wishes)) liveState.wishes = data.wishes;
        try { localStorage.setItem('nithik_bday_liked', liveState.liked ? '1' : '0'); } catch (e) {}
        syncLiveStatsUI();
        if (!silent) showToast(`🔄 Updated: ${liveState.likes} likes • ${liveState.views} views`, 2000);
      } catch (err) {
        // Offline or unreachable — fail gracefully without breaking 3D card!
      }
    }

    async function recordPageViewOnce() {
      try {
        if (sessionStorage.getItem('nithik_bday_viewed_session') === '1') {
          await fetchLiveStats(true);
          return;
        }
        sessionStorage.setItem('nithik_bday_viewed_session', '1');
        const res = await fetch(`${API_BASE}/api/view`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ deviceId })
        });
        if (res.ok) {
          const data = await res.json();
          liveState.likes = Number(data.likes) || 0;
          liveState.views = Number(data.views) || 0;
          liveState.wishesCount = Number(data.wishesCount) || 0;
          liveState.liked = !!data.liked;
          syncLiveStatsUI();
        }
        // Also load full wishes list
        fetchLiveStats(true);
      } catch (e) {
        fetchLiveStats(true);
      }
    }

    async function handleLikeToggle(e, likeOnly = false) {
      if (liveState.busy) return;
      const targetAction = (likeOnly || !liveState.liked) ? 'like' : 'unlike';
      if (targetAction === 'like') {
        spawnFloatingHearts(e && e.currentTarget);
        audio.playFrameClick();
      }

      // Optimistic update for instant mobile delight
      const prevLiked = liveState.liked;
      const prevLikes = liveState.likes;
      if (targetAction === 'like' && !liveState.liked) {
        liveState.liked = true;
        liveState.likes += 1;
      } else if (targetAction === 'unlike' && liveState.liked) {
        liveState.liked = false;
        liveState.likes = Math.max(0, liveState.likes - 1);
      }
      syncLiveStatsUI();

      liveState.busy = true;
      try {
        const res = await fetch(`${API_BASE}/api/like`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ deviceId, action: targetAction })
        });
        if (res.ok) {
          const data = await res.json();
          liveState.likes = Number(data.likes) || 0;
          liveState.views = Number(data.views) || 0;
          liveState.liked = !!data.liked;
          try { localStorage.setItem('nithik_bday_liked', liveState.liked ? '1' : '0'); } catch (err) {}
          syncLiveStatsUI();
          if (liveState.liked) {
            showToast(`❤️ Thank you! ${liveState.likes} people have blessed Nithik!`, 2600);
          }
        }
      } catch (err) {
        liveState.liked = prevLiked;
        liveState.likes = prevLikes;
        syncLiveStatsUI();
      } finally {
        liveState.busy = false;
      }
    }

    function openGuestbookModal() {
      guestbookModal.classList.remove('hidden');
      fetchLiveStats(true);
    }

    function closeGuestbookModal() {
      guestbookModal.classList.add('hidden');
    }

    if (btnCoverLike) btnCoverLike.addEventListener('click', (e) => handleLikeToggle(e, false));
    if (btnHudLike) btnHudLike.addEventListener('click', (e) => handleLikeToggle(e, false));
    if (btnModalLike) btnModalLike.addEventListener('click', (e) => handleLikeToggle(e, false));
    if (btnCoverGuestbook) btnCoverGuestbook.addEventListener('click', openGuestbookModal);
    if (btnGuestbook) btnGuestbook.addEventListener('click', openGuestbookModal);
    if (btnCloseGuestbook) btnCloseGuestbook.addEventListener('click', closeGuestbookModal);
    if (btnRefreshStats) btnRefreshStats.addEventListener('click', () => fetchLiveStats(false));
    if (guestbookModal) {
      guestbookModal.addEventListener('click', (e) => {
        if (e.target === guestbookModal) closeGuestbookModal();
      });
    }

    if (guestbookForm) {
      guestbookForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = gbName.value.trim();
        const message = gbMessage.value.trim();
        if (!name || !message) return;

        btnGbSubmit.disabled = true;
        btnGbSubmit.textContent = 'Sending Blessing… ✨';
        try {
          const res = await fetch(`${API_BASE}/api/wish`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ deviceId, name, message })
          });
          if (res.ok) {
            const data = await res.json();
            liveState.likes = Number(data.likes) || liveState.likes;
            liveState.views = Number(data.views) || liveState.views;
            liveState.wishesCount = Number(data.wishesCount) || liveState.wishesCount;
            liveState.liked = !!data.liked;
            if (Array.isArray(data.wishes)) liveState.wishes = data.wishes;
            try { localStorage.setItem('nithik_bday_liked', liveState.liked ? '1' : '0'); } catch (err) {}
            gbName.value = '';
            gbMessage.value = '';
            syncLiveStatsUI();
            spawnFloatingHearts(btnGbSubmit);
            audio.playCardOpen();
            if (world.isCardOpen) world.launchFireworkShow(4);
            showToast('💌 Your birthday blessing for Nithik is live!', 3200);
          } else {
            showToast('Could not send right now — please try again!', 2600);
          }
        } catch (err) {
          showToast('Network error — please check connection and try again.', 2800);
        } finally {
          btnGbSubmit.disabled = false;
          btnGbSubmit.textContent = 'Send Birthday Wish & ❤️ Like';
        }
      });
    }

    // Load live likes/views immediately & auto-refresh every 30s
    recordPageViewOnce();
    setInterval(() => fetchLiveStats(true), 30000);

    // =========================================================
    // KEYBOARD SHORTCUTS
    // =========================================================
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

      if (e.key === 'Escape') {
        if (!photoModal.classList.contains('hidden')) closePhotoModal();
        else if (!videoModal.classList.contains('hidden')) closeVideoModal();
        else if (!wishModal.classList.contains('hidden')) closeWishModal();
        else if (!guestbookModal.classList.contains('hidden')) closeGuestbookModal();
        return;
      }

      if (!photoModal.classList.contains('hidden')) {
        if (e.key === 'ArrowLeft') openPhotoModal(currentPhotoIdx - 1);
        if (e.key === 'ArrowRight') openPhotoModal(currentPhotoIdx + 1);
        return;
      }

      if (e.code === 'Space' && world.isCardOpen) {
        e.preventDefault();
        if (world.currentChapter === 4 && world.candleLit) {
          handleBlowCandle();
        } else {
          const next = !world.isPlayingMovie;
          world.setPlaying(next);
          syncPlayIcon(next);
        }
      }
    });
  });
})();
