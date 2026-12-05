document.addEventListener("DOMContentLoaded", () => {
  // ==============================
  // 1. 多言語辞書（EN / JA）
  // ==============================
  // ブラウザの言語に合わせて初期言語を決める（日本語環境なら日本語から開始）
  let currentLang = (navigator.language || "en").toLowerCase().startsWith("ja") ? "ja" : "en";

  const i18n = {
    en: {
      aboutBtn: "About",
      aboutTitle: "overtone",
      aboutBody: `
        <h3 class="about-section-title">Introduction</h3>
        <p>overtone is a web space designed to create a comfortable atmosphere and mental breathing room in your daily life by layering everyday environmental sounds.</p>
        <p>In acoustics, an overtone refers to the higher frequency components that resonate alongside a fundamental tone, shaping a sound's timbre, richness, and depth. When multiple sounds overlap, their overtones combine to alter the warmth, brightness, and spatial dimension of the resonance. In the same way, by letting various environmental sounds resonate together, this project aims to create a rich soundscape tailored to you—guiding you into a space where you can feel at ease.</p>
        <p>We hope this offers a quiet moment to step away from the rush of constant information and time, helping you reconnect with your own senses and pace.</p>

        <h3 class="about-section-title">How to Use</h3>
        <p class="about-step-title">1. Layer Your Sounds</p>
        <p>Select any sounds that catch your ear from the sound list in the center, and adjust their volume balance freely. Alongside discovering your own combinations, you can also explore curated presets inspired by specific scenes and moods.</p>
        <p class="about-step-title">2. Tune the Atmosphere</p>
        <p>Along with the audio, you can adjust the background color and the movement speed of the visual shapes. Choose the brightness and rhythm intuitively to match your time, place, and mood, and shape an environment that feels right for you.</p>
      `,
      soundSelection: "Sound Selection",
      backBtn: "Back",
      presetsTitle: "Presets",
      categoriesTitle: "Categories",
      catAll: "All",
      catWater: "Water",
      catNature: "Nature",
      catLife: "Life",
      catCity: "City",
      catActive: "Active",
      presetSummer: "midsummer shade",
      presetOcean: "shoreline dusk",
      presetHouse: "morning kitchen",
      presetForest: "deep woods rain",
      presetRainy: "rainy window", // 日本語「雨の日の窓辺」に合わせて変更
      speedLabel: "Speed",
      toneLabel: "Tone",
      toneTeal: "Teal (Default)",
      toneMidnight: "Midnight Blue",
      toneSunset: "Warm Sunset",
      // aria-label 用
      ariaPlayAll: "Resume All",
      ariaPauseAll: "Pause All",
      ariaSwitchLang: "Switch to Japanese",
      ariaMasterVolume: "Master Volume",
      ariaSoundList: "Sound List",
      sounds: {
        sound1: "waves",
        sound2: "stream-deep",
        sound3: "stream",
        sound4: "stream&birds",
        sound5: "rainy forest",
        sound6: "cicadas",
        sound7: "brown cicadas",
        sound8: "bell cricket",
        sound9: "clock",
        sound10: "running water",
        sound11: "city traffic",
        sound12: "rainy street"
      }
    },
    ja: {
      aboutBtn: "このサイトについて",
      aboutTitle: "overtone",
      aboutBody: `
        <h3 class="about-section-title">はじめに</h3>
        <p>overtone は、日常の環境音を重ね合わせることで、心地よい空気感と心の余白をつくるためのウェブ空間です。</p>
        <p>音響学における「倍音（overtone）」とは、基音とともに響く高い周波数成分を指し、音の音色や豊かさ、奥行きを形づくる要素です。複数の音が重なり合うと、それぞれの倍音が混ざり合い、響きの温かさや明るさ、空間の広がりが変化します。同じように、さまざまな環境音を響き合わせることで、あなた自身に寄り添う豊かなサウンドスケープを生み出し、ほっと落ち着ける空間へと導くことを目指しています。</p>
        <p>絶え間ない情報や時間の流れから少し離れ、自分の感覚やペースを取り戻す静かなひとときになれば幸いです。</p>

        <h3 class="about-section-title">使い方</h3>
        <p class="about-step-title">1. 音を重ねる</p>
        <p>画面中央のサウンドリストから気になる音を選び、音量バランスを自由に調整できます。自分だけの組み合わせを見つけるほか、特定の情景や気分をイメージしたプリセットも楽しめます。</p>
        <p class="about-step-title">2. 空間の雰囲気を整える</p>
        <p>音だけでなく、背景の色合いや図形の動く速さも調整できます。時間や場所、そのときの気分に合わせて明るさやリズムを直感的に選び、心地よい環境を整えてみてください。</p>
      `,
      soundSelection: "サウンド選択",
      backBtn: "戻る",
      presetsTitle: "プリセット",
      categoriesTitle: "カテゴリー",
      catAll: "すべて",
      catWater: "水",
      catNature: "自然",
      catLife: "生活",
      catCity: "街",
      catActive: "再生中",
      presetSummer: "真夏の木陰",
      presetOcean: "夕暮れの波打ち際",
      presetHouse: "朝の台所",
      presetForest: "雨の森の奥",
      presetRainy: "雨の日の窓辺",
      speedLabel: "速さ",
      toneLabel: "色合い",
      toneTeal: "ティール（初期設定）",
      toneMidnight: "ミッドナイトブルー",
      toneSunset: "ウォームサンセット",
      ariaPlayAll: "すべて再開",
      ariaPauseAll: "すべて一時停止",
      ariaSwitchLang: "英語に切り替え",
      ariaMasterVolume: "全体の音量",
      ariaSoundList: "サウンドリスト",
      sounds: {
        sound1: "波音",
        sound2: "深い小川",
        sound3: "小川の流れ",
        sound4: "小川と鳥たち",
        sound5: "雨の日の森",
        sound6: "蝉の声",
        sound7: "アブラゼミ",
        sound8: "スズムシ",
        sound9: "秒針の音",
        sound10: "水道から流れる水",
        sound11: "街の中",
        sound12: "雨の日の街中"
      }
    }
  };

  // ==============================
  // 2. サウンドマスターデータ
  //    （表示名は i18n.sounds に一本化。ここには持たない）
  // ==============================
  const soundData = [
    { id: "sound1", src: "sound/waves.wav", category: "Water" },
    { id: "sound2", src: "sound/stream-deep.wav", category: "Water" },
    { id: "sound3", src: "sound/stream.wav", category: "Water" }, // ← "water" を "Water" に修正
    { id: "sound4", src: "sound/stream&birds.wav", category: "Water" },
    { id: "sound5", src: "sound/rainyforest.wav", category: "Nature" },
    { id: "sound6", src: "sound/cicadas.wav", category: "Nature" },
    { id: "sound7", src: "sound/cicadas2.wav", category: "Nature" },
    { id: "sound8", src: "sound/eveninginsects.wav", category: "Nature" },
    { id: "sound9", src: "sound/clock.mp3", category: "Life" },
    { id: "sound10", src: "sound/runningwater.wav", category: "Life" },
    { id: "sound11", src: "sound/citytraffic.mp3", category: "City" },
    { id: "sound12", src: "sound/rainystreet.mp3", category: "City" }
  ];

  // ==============================
  // 3. Web Audio API の準備
  //    音の流れ： source → fadeGain → volGain(個別バランス) → masterGain → スピーカー
  //    GainNode を使うので、iPhone でも個別音量・プリセットの調合が反映される
  // ==============================
  const FADE_IN_SEC = 0.8;
  const FADE_OUT_SEC = 0.4;

  // 各サウンドの個別音量の初期値（0〜1）。スライダーの表示と実際の音量の両方でこの値を使う
  const DEFAULT_SOUND_VOLUME = 0.65;

  // スマホでもスライダーを表示する（true にするとスマホでは隠す。CSS 側の指定は不要になりました）
  const HIDE_SLIDERS_ON_SMARTPHONE = false;

  let audioCtx = null;
  let masterGain = null;
  let masterVolume = 0.5;
  let activePresetKey = null;

  // 各サウンドの状態
  // wantPlaying: 「鳴らしたい」状態（読み込み中でも true） / source: 実際に鳴っているノード
  const sounds = {};
  const userPlayingState = {};
  soundData.forEach(item => {
    sounds[item.id] = {
      buffer: null,
      loading: null,
      source: null,
      fadeGain: null,
      volGain: null,
      startedAt: 0,
      offset: 0,
      vol: DEFAULT_SOUND_VOLUME,
      wantPlaying: false
    };
    userPlayingState[item.id] = false;
  });

  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  // AudioContext はユーザー操作の中で作る必要があるため、再生時に初めて作成する
  function ensureAudioContext() {
    if (audioCtx) return audioCtx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    audioCtx = new Ctx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = masterVolume;
    masterGain.connect(audioCtx.destination);
    return audioCtx;
  }

  function ensureVolGain(id) {
    const st = sounds[id];
    if (!st.volGain) {
      st.volGain = audioCtx.createGain();
      st.volGain.gain.value = st.vol;
      st.volGain.connect(masterGain);
    }
    return st.volGain;
  }

  // 再生するときに初めてファイルを読み込む（preload=none 相当）
  function loadBuffer(id) {
    const st = sounds[id];
    if (st.buffer) return Promise.resolve(st.buffer);
    if (st.loading) return st.loading;

    const item = soundData.find(s => s.id === id);
    st.loading = fetch(item.src)
      .then(res => {
        if (!res.ok) throw new Error(`${item.src} の読み込みに失敗 (${res.status})`);
        return res.arrayBuffer();
      })
      .then(data => audioCtx.decodeAudioData(data))
      .then(decoded => {
        st.buffer = decoded;
        st.loading = null;
        return decoded;
      })
      .catch(err => {
        st.loading = null;
        throw err;
      });
    return st.loading;
  }

  // 実際に音を鳴らし始める（継ぎ目のないループ＋フェードイン）
  function startSource(id, buffer) {
    const st = sounds[id];
    const now = audioCtx.currentTime;

    const source = audioCtx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const fadeGain = audioCtx.createGain();
    fadeGain.gain.setValueAtTime(0, now);
    fadeGain.gain.linearRampToValueAtTime(1, now + FADE_IN_SEC);

    source.connect(fadeGain);
    fadeGain.connect(ensureVolGain(id));

    const startOffset = buffer.duration > 0 ? st.offset % buffer.duration : 0;
    source.start(0, startOffset);

    st.source = source;
    st.fadeGain = fadeGain;
    st.startedAt = now;
    st.offset = startOffset;
  }

  // 音をフェードアウトして止める（再生位置を記録しておく）
  function stopSource(id) {
    const st = sounds[id];
    if (!st.source || !audioCtx) return;

    const now = audioCtx.currentTime;
    const source = st.source;
    const fadeGain = st.fadeGain;

    if (st.buffer && st.buffer.duration > 0) {
      st.offset = (st.offset + (now - st.startedAt)) % st.buffer.duration;
    }

    st.source = null;
    st.fadeGain = null;

    fadeGain.gain.cancelScheduledValues(now);
    fadeGain.gain.setValueAtTime(fadeGain.gain.value, now);
    fadeGain.gain.linearRampToValueAtTime(0, now + FADE_OUT_SEC);
    source.stop(now + FADE_OUT_SEC + 0.02);
    source.onended = () => {
      source.disconnect();
      fadeGain.disconnect();
    };
  }

  function setVolume(id, value) {
    const st = sounds[id];
    st.vol = clamp01(value);
    if (st.volGain && audioCtx) {
      st.volGain.gain.setTargetAtTime(st.vol, audioCtx.currentTime, 0.05);
    }
  }

  // ==============================
  // 4. スマホ判定 ＆ UI ヘルパー
  // ==============================
  function isSmartphone() {
    const isNarrowScreen = window.matchMedia("(max-width: 768px)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const isSmallViewport = Math.min(window.innerWidth, window.innerHeight) <= 480;
    return isNarrowScreen || (isCoarsePointer && isSmallViewport);
  }

  function shouldHideSliders() {
    return HIDE_SLIDERS_ON_SMARTPHONE && isSmartphone();
  }

  // サウンド項目の見た目（ボタン・背景・スライダー表示）を更新
  // state: "on" | "off" | "loading"
  function setItemUI(id, state) {
    const playBtn = document.getElementById(`btn-${id}`);
    const volWrap = document.getElementById(`volWrap-${id}`);
    const soundItem = document.getElementById(`item-${id}`);
    const isOn = state === "on" || state === "loading";

    if (playBtn) {
      playBtn.textContent = state === "loading" ? "…" : (isOn ? "⏸" : "▶︎");
      playBtn.classList.toggle("playing", isOn);
    }
    if (soundItem) soundItem.classList.toggle("active", isOn);
    if (volWrap) {
      volWrap.style.display = isOn && !shouldHideSliders() ? "flex" : "none";
    }
  }

  // ==============================
  // 5. 再生・停止
  // ==============================
  const globalPauseBtn = document.getElementById("globalPauseBtn");

  function updateGlobalPlayButtonUI() {
    if (!globalPauseBtn) return;
    const dict = i18n[currentLang];
    const isAnyPlaying = soundData.some(item => sounds[item.id].wantPlaying);
    const iconEl = globalPauseBtn.querySelector(".global-btn-icon");

    globalPauseBtn.classList.toggle("is-playing", isAnyPlaying);
    globalPauseBtn.classList.toggle("is-paused", !isAnyPlaying);
    if (iconEl) iconEl.textContent = isAnyPlaying ? "⏸" : "▶︎";
    globalPauseBtn.setAttribute("aria-label", isAnyPlaying ? dict.ariaPauseAll : dict.ariaPlayAll);
  }

  // 【機能】指定したサウンドを再生する（vol を渡すとその個別音量に設定）
  async function playAudio(id, vol = null) {
    const st = sounds[id];
    if (!st) return;

    // ユーザー操作の最中に AudioContext を用意（await より前に呼ぶのが重要）
    ensureAudioContext();

    const slider = document.getElementById(`slider-${id}`);
    if (vol !== null) {
      setVolume(id, parseFloat(vol));
      if (slider) slider.value = st.vol;
    } else if (slider) {
      setVolume(id, parseFloat(slider.value));
    }

    // すでに鳴っている／読み込み中なら音量だけ反映して終わり
    if (st.wantPlaying) return;

    st.wantPlaying = true;
    userPlayingState[id] = true;
    setItemUI(id, st.buffer ? "on" : "loading");
    updateGlobalPlayButtonUI();

    try {
      if (audioCtx.state === "suspended") await audioCtx.resume();
      const buffer = await loadBuffer(id);

      // 読み込み中に止められていたら鳴らさない
      if (!st.wantPlaying || st.source) return;

      ensureVolGain(id);
      startSource(id, buffer);
      setItemUI(id, "on");
    } catch (err) {
      console.error("再生エラー:", err);
      st.wantPlaying = false;
      userPlayingState[id] = false;
      setItemUI(id, "off");
    }
    updateGlobalPlayButtonUI();
  }

  // 【機能】指定したサウンドを一時停止（再生位置は保持）
  function pauseAudio(id) {
    const st = sounds[id];
    if (!st) return;
    st.wantPlaying = false;
    stopSource(id);
    userPlayingState[id] = false;
    setItemUI(id, "off");
    updateGlobalPlayButtonUI();
  }

  // 【機能】指定したサウンドを停止し、再生位置を先頭に戻す
  function stopAudioCompletely(id) {
    const st = sounds[id];
    if (!st) return;
    st.wantPlaying = false;
    stopSource(id);
    st.offset = 0; // stopSource の後で 0 に戻す
    userPlayingState[id] = false;
    setItemUI(id, "off");
    updateGlobalPlayButtonUI();
  }

  function stopAllSoundsCompletely() {
    soundData.forEach(item => stopAudioCompletely(item.id));
  }

  // 【機能】鳴っているすべての音を一時停止（再開用に記録）
  function pauseAllSounds() {
    const playingIds = soundData.filter(item => sounds[item.id].wantPlaying).map(item => item.id);
    playingIds.forEach(id => pauseAudio(id));
    playingIds.forEach(id => { userPlayingState[id] = true; });
    updateGlobalPlayButtonUI();
  }

  // 【機能】一時停止前に鳴っていた音（なければ最初の音）を再開
  function resumeAllSounds() {
    const hasSavedPlaying = soundData.some(item => userPlayingState[item.id]);
    if (hasSavedPlaying) {
      soundData.forEach(item => {
        if (userPlayingState[item.id]) playAudio(item.id);
      });
    } else if (soundData.length > 0) {
      playAudio(soundData[0].id);
    }
  }

  // ==============================
  // 6. 言語切替
  // ==============================
  const langToggleBtn = document.getElementById("langToggleBtn");

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = i18n[lang];

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (dict && dict[key]) {
        if (key === "aboutBody") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    soundData.forEach(item => {
      const nameEl = document.querySelector(`#item-${item.id} .sound-name`);
      if (nameEl) nameEl.textContent = dict.sounds[item.id] || item.id;
    });

    if (langToggleBtn) {
      langToggleBtn.textContent = lang === "en" ? "JA" : "EN";
      langToggleBtn.setAttribute("aria-label", dict.ariaSwitchLang);
    }

    const masterSlider = document.getElementById("masterVolumeSlider");
    if (masterSlider) masterSlider.setAttribute("aria-label", dict.ariaMasterVolume);

    const openSoundListBtn = document.getElementById("openSoundListBtn");
    if (openSoundListBtn) openSoundListBtn.setAttribute("aria-label", dict.ariaSoundList);

    updateGlobalPlayButtonUI();
  }

  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      applyLanguage(currentLang === "en" ? "ja" : "en");
    });
  }

  // ==============================
  // 7. スライダー表示の切替（端末に合わせる）
  // ==============================
  function applyVolumeSliderVisibility() {
    const hideSliders = shouldHideSliders();

    const masterSlider = document.getElementById("masterVolumeSlider");
    if (masterSlider) {
      const masterWrap = masterSlider.closest(".master-vol-wrapper, .volume-control-wrapper") || masterSlider.parentElement;
      if (masterWrap) {
        masterWrap.style.display = hideSliders ? "none" : "";
      } else {
        masterSlider.style.display = hideSliders ? "none" : "";
      }
    }

    soundData.forEach(item => {
      const volWrap = document.getElementById(`volWrap-${item.id}`);
      if (!volWrap) return;
      const isOn = sounds[item.id].wantPlaying;
      volWrap.style.display = hideSliders ? "none" : (isOn ? "flex" : "none");
    });
  }

  // ==============================
  // 8. モーダルの開閉（サウンドリスト / About）
  // ==============================
  const soundModal = document.getElementById("soundModal");
  const openSoundListBtn = document.getElementById("openSoundListBtn");
  const closeSoundListBtn = document.getElementById("closeSoundListBtn");

  if (openSoundListBtn && soundModal) {
    openSoundListBtn.addEventListener("click", (e) => {
      e.preventDefault();
      soundModal.classList.add("open");
      applyVolumeSliderVisibility();
    });
  }
  if (closeSoundListBtn && soundModal) {
    closeSoundListBtn.addEventListener("click", () => soundModal.classList.remove("open"));
  }
  if (soundModal) {
    soundModal.addEventListener("click", (e) => {
      if (e.target === soundModal) soundModal.classList.remove("open");
    });
  }

  const aboutModal = document.getElementById("aboutModal");
  const openAboutBtn = document.getElementById("openAboutBtn");
  const closeAboutBtn = document.getElementById("closeAboutBtn");

  if (openAboutBtn && aboutModal) {
    openAboutBtn.addEventListener("click", () => aboutModal.classList.add("open"));
  }
  if (closeAboutBtn && aboutModal) {
    closeAboutBtn.addEventListener("click", () => aboutModal.classList.remove("open"));
  }
  if (aboutModal) {
    aboutModal.addEventListener("click", (e) => {
      if (e.target === aboutModal) aboutModal.classList.remove("open");
    });
  }

  // ==============================
  // 9. サウンド一覧の生成
  // ==============================
  const container = document.getElementById("soundListContainer");
  if (container) {
    soundData.forEach(item => {
      const soundEl = document.createElement("div");
      soundEl.className = "sound-item";
      soundEl.id = `item-${item.id}`;
      soundEl.dataset.soundId = item.id;
      soundEl.dataset.category = item.category;

      const initialName = i18n[currentLang].sounds[item.id] || item.id;

      // スライダーの初期値は DEFAULT_SOUND_VOLUME。全体音量は masterGain 側で掛かる
      soundEl.innerHTML = `
        <div class="sound-item-header">
          <span class="sound-name">${initialName}</span>
          <button class="play-toggle-btn" id="btn-${item.id}" type="button">▶︎</button>
        </div>
        <div class="volume-control-wrapper" id="volWrap-${item.id}" style="display: none;">
          <input type="range" class="vol-slider" min="0" max="1" step="0.01" value="${DEFAULT_SOUND_VOLUME}" id="slider-${item.id}">
        </div>
      `;

      container.appendChild(soundEl);

      const playBtn = soundEl.querySelector(`#btn-${item.id}`);
      const slider = soundEl.querySelector(`#slider-${item.id}`);

      if (playBtn) {
        playBtn.addEventListener("click", () => {
          if (sounds[item.id].wantPlaying) {
            pauseAudio(item.id);
          } else {
            playAudio(item.id);
          }
        });
      }

      if (slider) {
        slider.addEventListener("input", (e) => {
          setVolume(item.id, parseFloat(e.target.value));
        });
      }
    });
  }

  // ==============================
  // 10. サウンド一覧のフィルタ
  // ==============================
  function filterSoundList(target) {
    document.querySelectorAll(".sound-item").forEach(item => {
      const soundId = item.dataset.soundId;
      const category = item.dataset.category;

      if (Array.isArray(target)) {
        item.classList.toggle("hidden", !target.includes(soundId));
      } else {
        const shouldShow = target === "all" || category === target;
        item.classList.toggle("hidden", !shouldShow);
      }
    });
  }

  // ==============================
  // 11. 全体の再生/一時停止ボタン ＆ マスター音量
  // ==============================
  if (globalPauseBtn) {
    globalPauseBtn.addEventListener("click", () => {
      const isAnyPlaying = soundData.some(item => sounds[item.id].wantPlaying);
      if (isAnyPlaying) {
        pauseAllSounds();
      } else {
        resumeAllSounds();
      }
    });
  }

  const masterVolumeSlider = document.getElementById("masterVolumeSlider");
  if (masterVolumeSlider) {
    masterVolumeSlider.addEventListener("input", (e) => {
      masterVolume = clamp01(parseFloat(e.target.value));
      if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(masterVolume, audioCtx.currentTime, 0.05);
      }
    });
  }

  // ==============================
  // 12. プリセット
  // ==============================
  const presets = {
    Summer: { sound6: 0.6, sound2: 0.5, sound4: 0.25 },
    Ocean: { sound1: 0.7, sound8: 0.35, sound11: 0.2 },
    House: { sound10: 0.55, sound9: 0.7, sound4: 0.25 },
    RainyForest: { sound5: 0.7, sound2: 0.4, sound6: 0.15 },
    Rainyday: { sound12: 0.55, sound9: 0.7, sound10: 0.25 }
  };

  const presetButtons = document.querySelectorAll(".preset-btn");
  const activePresetTagBtn = document.getElementById("activePresetTagBtn");
  const tagButtons = document.querySelectorAll(".tag-btn");

  // プリセット選択で再生・絞り込み、再クリックで解除・停止
  presetButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const presetKey = btn.dataset.preset;

      // 同じプリセットをもう一度押した → 解除して停止
      if (activePresetKey === presetKey) {
        stopAllSoundsCompletely();
        activePresetKey = null;
        btn.classList.remove("active-preset");
        if (activePresetTagBtn) activePresetTagBtn.style.display = "none";

        const activeTagBtn = document.querySelector(".tag-btn.active-tag");
        const currentCategory = activeTagBtn && activeTagBtn !== activePresetTagBtn
          ? activeTagBtn.dataset.category
          : "all";

        tagButtons.forEach(b => b.classList.remove("active-tag"));
        const fallbackBtn = document.querySelector(`.tag-btn[data-category="${currentCategory}"]`);
        if (fallbackBtn) fallbackBtn.classList.add("active-tag");

        filterSoundList(currentCategory);
        return;
      }

      // 別のプリセットへ切替：いったん全停止してから新しい調合を鳴らす
      // （停止は即座にフラグが切り替わるため、直後の play と衝突しない）
      stopAllSoundsCompletely();
      presetButtons.forEach(b => b.classList.remove("active-preset"));
      btn.classList.add("active-preset");
      activePresetKey = presetKey;

      const targetPreset = presets[presetKey];
      if (targetPreset) {
        const targetSoundIds = Object.keys(targetPreset);
        targetSoundIds.forEach(soundId => {
          playAudio(soundId, targetPreset[soundId]); // スマホでも個別音量が反映される
        });
        filterSoundList(targetSoundIds);

        if (activePresetTagBtn) {
          activePresetTagBtn.style.display = "inline-block";
          tagButtons.forEach(b => b.classList.remove("active-tag"));
          activePresetTagBtn.classList.add("active-tag");
        }
      }
    });
  });

  // カテゴリータブの絞り込み
  tagButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const selectedCategory = btn.dataset.category;
      tagButtons.forEach(b => b.classList.remove("active-tag"));
      btn.classList.add("active-tag");

      if (selectedCategory === "preset-active" && activePresetKey && presets[activePresetKey]) {
        filterSoundList(Object.keys(presets[activePresetKey]));
      } else {
        filterSoundList(selectedCategory);
      }
    });
  });

  // ==============================
  // 13. 背景（速さ・色合い）
  // ==============================
  const speedSlider = document.getElementById("speedSlider");
  if (speedSlider) {
    speedSlider.addEventListener("input", (e) => {
      const val = e.target.value;
      document.querySelectorAll(".circles li").forEach((li, index) => {
        const durationFactor = (index % 3 === 0) ? 0.6 : (index % 2 === 0 ? 1.0 : 1.4);
        li.style.animationDuration = `${val * durationFactor}s`;
      });
    });
  }

  const toneSelect = document.getElementById("toneSelect");

  function updateThemeIcons(theme) {
    const isDark = theme === "midnight";
    document.querySelectorAll("img[data-icon-light][data-icon-dark]").forEach(img => {
      img.src = isDark ? img.dataset.iconDark : img.dataset.iconLight;
    });
  }

  if (toneSelect) {
    toneSelect.addEventListener("change", (e) => {
      const theme = e.target.value;
      document.body.classList.remove("theme-midnight", "theme-sunset");
      if (theme === "midnight") {
        document.body.classList.add("theme-midnight");
      } else if (theme === "sunset") {
        document.body.classList.add("theme-sunset");
      }
      updateThemeIcons(theme);
    });
    updateThemeIcons(toneSelect.value);
  }

  // ==============================
  // 14. 初期化
  // ==============================
  applyLanguage(currentLang);
  applyVolumeSliderVisibility();
  updateGlobalPlayButtonUI();
  window.addEventListener("resize", applyVolumeSliderVisibility);
});