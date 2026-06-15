// Web Audio Engine for Cyber Sounds
class CyberSynth {
  constructor() {
    this.ctx = null;
    this.muted = true;
    this.ambientOsc = null;
    this.ambientGain = null;
  }

  init() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.startAmbient();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.muted) {
      if (this.ambientGain) this.ambientGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
    } else {
      this.init();
      if (this.ambientGain) this.ambientGain.gain.setTargetAtTime(0.02, this.ctx.currentTime, 0.2);
    }
    return this.muted;
  }

  playClick() {
    if (this.muted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.08);
    
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.09);
  }

  playHover() {
    if (this.muted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(120, this.ctx.currentTime);
    
    gain.gain.setValueAtTime(0.03, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  playTick() {
    if (this.muted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.06);
  }

  playSuccess() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.setValueAtTime(0.05, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.15);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.16);
    });
  }

  playFail() {
    if (this.muted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(220, this.ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(110, this.ctx.currentTime + 0.3);
    
    gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.32);
  }

  startAmbient() {
    if (this.muted || !this.ctx) return;
    
    this.ambientOsc = this.ctx.createOscillator();
    this.ambientGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    
    this.ambientOsc.type = 'sine';
    this.ambientOsc.frequency.setValueAtTime(55, this.ctx.currentTime); // Low A hum
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(120, this.ctx.currentTime);
    
    this.ambientGain.gain.setValueAtTime(0.02, this.ctx.currentTime);
    
    this.ambientOsc.connect(filter);
    filter.connect(this.ambientGain);
    this.ambientGain.connect(this.ctx.destination);
    
    this.ambientOsc.start();
  }
}

const synth = new CyberSynth();

// Terminal Disinformation Monitor Simulation
const terminalLogs = [
  "INITIALIZING NATIONAL DEFENSE NETWORK...",
  "ESTABLISHING SECURE GATEWAY PROTOCOL... [OK]",
  "MONITORING SOCIAL DISCOURSE NODES (TIKTOK, ZALO, FACEBOOK)...",
  "CYBER DISINFORMATION THREAT LEVEL: STABLE // ORANGE",
  "ANOMALOUS DATA SHARING ACTIVITY SPOTTED IN MULTIPLE DOMAINS.",
  "DEEP INJECTED ANALYSIS IN PROGRESS...",
  "SCANNING METADATA: 14,028 NODES PARSED IN 45ms.",
  "WARNING: SUSPECTED BOTNET AMPLIFICATION DETECTED.",
  "disinformation_spread_index: 87.4% FOR UNVERIFIED NEWS.",
  "CORRELATING NEWS SITES AGAINST OFFICIAL GOVERNMENT DATABASES...",
  "WARNING: EMOTIONAL SHARING FACTOR AT 62.5%. SHARES DENSELY GROUPED.",
  "ACTIVATING STEP-BY-STEP CYBER WARFARE MITIGATION HANDBOOK...",
  "SECURE CHANNEL READY FOR USER INTERACTION."
];

function initTerminal() {
  const body = document.getElementById("terminal-body");
  if (!body) return;
  
  let index = 0;
  
  function addLogLine(text, delay = 0) {
    setTimeout(() => {
      const line = document.createElement("div");
      line.className = "terminal-log-line";
      line.innerHTML = `<span style="color: var(--primary-color)">[SYSTEM_LOG // ${new Date().toLocaleTimeString()}]</span> ${text}`;
      
      // Auto scroll to bottom
      body.insertBefore(line, body.lastElementChild);
      body.scrollTop = body.scrollHeight;
      
      // Play a tiny tick sound
      synth.playHover();
      
    }, delay);
  }

  // Initial load
  let accumulatedDelay = 0;
  terminalLogs.forEach((log) => {
    accumulatedDelay += Math.floor(Math.random() * 400) + 150;
    addLogLine(log, accumulatedDelay);
  });

  // Keep it running forever
  setInterval(() => {
    const randomSystemLogs = [
      "SYSTEM STATUS: SECURE. PACKET CAPTURE RATE: 99.8%.",
      "MONITOR // Trace-route verified to government portals.",
      "ALERT: Blocked 12 untrusted news URLs matching spam signature.",
      "USER STATE CHECK: Analyzing cognitive defense compliance...",
      "DATABASE UPDATE: Synced Disinfo Blocklist (2,045 active URLs).",
      "METRIC TRACK: Gen Z digital engagement rate: 94.2%.",
      "ALERT: Detected localized emotion baiting headline on Zalo."
    ];
    const randLog = randomSystemLogs[Math.floor(Math.random() * randomSystemLogs.length)];
    addLogLine(randLog, 0);
  }, 4000);
}

// Bento Grid scroll counter animations
function initCounters() {
  const counters = document.querySelectorAll(".scoreboard-number");
  
  const options = {
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetVal = parseFloat(target.getAttribute("data-target"));
        animateVal(target, targetVal);
        observer.unobserve(target);
      }
    });
  }, options);

  counters.forEach(c => observer.observe(c));

  function animateVal(elem, targetVal) {
    let startVal = 0.0;
    const duration = 1500; // ms
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // easeOutQuad curve
      const ease = progress * (2 - progress);
      const currentVal = startVal + (targetVal - startVal) * ease;
      
      elem.innerText = currentVal.toFixed(1) + "%";
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        elem.innerText = targetVal.toFixed(1) + "%";
      }
    }

    requestAnimationFrame(update);
  }
}

// Bento Grid Cards "Xem Chi Tiết" Expanders
function initDetailsToggle() {
  const triggers = document.querySelectorAll(".card-detail-trigger");
  triggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
      synth.playClick();
      const cardId = trigger.getAttribute("data-card");
      const content = document.getElementById(`detail-${cardId}`);
      const isExpanded = content.classList.contains("active");

      if (isExpanded) {
        content.classList.remove("active");
        trigger.innerHTML = `Xem chi tiết <span class="material-symbols-outlined" style="font-size: 16px;">arrow_drop_down</span>`;
      } else {
        content.classList.add("active");
        trigger.innerHTML = `Thu gọn <span class="material-symbols-outlined" style="font-size: 16px;">arrow_drop_up</span>`;
      }
    });
  });
}

// Cinematic HUD Video Player Simulator with Google Drive Embed
let videoPlaying = false;
let videoInterval = null;
let subtitleIndex = 0;
const videoSubtitles = [
  "BẮT ĐẦU TRUYỀN DẪN TÍN HIỆU PHỎNG VẤN [ACTIVE]",
  "Gen Z có một lợi thế khổng lồ: Họ sinh ra trong môi trường số hóa...",
  "Họ tiếp cận tri thức chỉ bằng một cú chạm.",
  "Nhưng đây cũng là gót chân Achilles của thế hệ trẻ.",
  "Tin giả lan truyền nhanh gấp 6 lần tin thật nhờ đánh vào cảm xúc.",
  "Khi bạn nhấn 'Chia sẻ' một tin tức kích động mà không kiểm chứng...",
  "Bạn vô tình trở thành một người lính bị tước vũ khí trên chiến trường.",
  "Giữ nước thời đại số không còn là súng đạn...",
  "Mà chính là một tinh thần tỉnh táo, một bộ lọc dữ liệu kiên cường.",
  "Hãy đứng vững trên biên cương số của quốc gia! [HẾT BẢN TIN]"
];

function initVideoHUD() {
  const container = document.getElementById("video-hud");
  const playBtn = document.getElementById("play-btn-overlay");
  const captions = document.getElementById("video-captions");
  const canvas = document.getElementById("waveform-canvas");
  const recTime = document.getElementById("rec-time");
  
  if (!container) return;

  const canvasCtx = canvas.getContext("2d");
  let animationId = null;

  function resizeCanvas() {
    canvas.width = container.clientWidth;
    canvas.height = 100;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function drawWaveform() {
    canvasCtx.clearRect(0, 0, canvas.width, canvas.height);
    canvasCtx.lineWidth = 2;
    canvasCtx.strokeStyle = "rgba(0, 240, 255, 0.7)";
    canvasCtx.beginPath();

    const sliceWidth = canvas.width / 80;
    let x = 0;

    for (let i = 0; i < 80; i++) {
      let magnitude = 10;
      if (videoPlaying) {
        magnitude = Math.random() * 45 + 5;
      } else {
        magnitude = Math.sin(i * 0.1 + performance.now() * 0.005) * 5 + 6;
      }
      
      const y = canvas.height / 2 + (Math.random() - 0.5) * magnitude;
      if (i === 0) {
        canvasCtx.moveTo(x, y);
      } else {
        canvasCtx.lineTo(x, y);
      }
      x += sliceWidth;
    }
    canvasCtx.stroke();
    animationId = requestAnimationFrame(drawWaveform);
  }
  drawWaveform();

  // REC counter
  let seconds = 0;
  setInterval(() => {
    if (videoPlaying) {
      seconds++;
      const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
      const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
      const secs = String(seconds % 60).padStart(2, '0');
      recTime.innerText = `REC // ${hrs}:${mins}:${secs}`;
    }
  }, 1000);

  // Toggle Video simulation & load Google Drive preview iframe
  container.addEventListener("click", () => {
    if (videoPlaying) return; // Let iframe player controls take over clicks
    
    synth.playClick();
    videoPlaying = true;
    container.classList.add("playing");

    // Dynamic iframe creation to embed Google Drive preview
    let iframe = container.querySelector("iframe");
    if (!iframe) {
      iframe = document.createElement("iframe");
      // Convert view URL to preview URL for embedded player
      iframe.src = "https://drive.google.com/file/d/1DmC_tvyKQiVHp-yQphvVqgAU-C4gOPB0/preview";
      iframe.setAttribute("allow", "autoplay; encrypted-media");
      iframe.setAttribute("allowfullscreen", "true");
      container.appendChild(iframe);
    }

    // Start subtitles slideshow
    subtitleIndex = 0;
    captions.innerText = videoSubtitles[subtitleIndex];
    videoInterval = setInterval(() => {
      subtitleIndex = (subtitleIndex + 1) % videoSubtitles.length;
      captions.innerText = videoSubtitles[subtitleIndex];
      synth.playHover();
    }, 4200);
  });
}

// 3-Step Interactive Handbook Logic
let activeStep = 1;
let completedSteps = { 1: false, 2: false, 3: false };

// Step 1: 3-Second Wait Timer (Optimized with smooth CSS-driven transition)
let step1Timer = null;
let step1SecsLeft = 3;
function initStep1() {
  const btn = document.getElementById("step1-start-btn");
  const timerCircle = document.getElementById("timer-progress");
  const timerText = document.getElementById("timer-text");
  const stepCard = document.getElementById("step-1-card");
  
  if (!btn) return;

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (completedSteps[1]) return;
    
    synth.playClick();
    btn.disabled = true;
    btn.innerText = "ĐANG ĐẾM NGƯỢC...";
    step1SecsLeft = 3;
    timerText.innerText = "Chậm lại 3s...";
    
    // Activate smooth continuous transition via CSS
    timerCircle.style.transition = "stroke-dashoffset 3s linear";
    timerCircle.style.strokeDashoffset = "0";

    // Start ticking sound and text display interval
    synth.playTick();
    step1Timer = setInterval(() => {
      step1SecsLeft--;
      
      if (step1SecsLeft <= 0) {
        clearInterval(step1Timer);
        timerText.innerText = "XÁC MINH XONG";
        btn.innerText = "HOÀN THÀNH BƯỚC 1";
        btn.style.background = "rgba(0, 240, 255, 0.2)";
        btn.style.borderColor = "var(--primary-color)";
        btn.style.color = "var(--primary-color)";
        
        stepCard.classList.add("completed");
        completedSteps[1] = true;
        synth.playSuccess();
        
        // Unlock Step 2
        unlockStep(2);
      } else {
        synth.playTick();
        timerText.innerText = `${step1SecsLeft} Giây...`;
      }
    }, 1000);
  });
}

// Step 2: Interactive news quiz database
const quizDatabase = [
  {
    text: "Tin số 1: 'Nhận ngay 500k lì xì tết từ Chính phủ khi truy cập đường link: gov-nhan-qua-free.com'",
    isFake: true,
    feedback: "CHÍNH XÁC. Đây là thủ đoạn lừa đảo Phishing tinh vi đánh vào lòng tham. Các website chính thống có đuôi .gov.vn"
  },
  {
    text: "Tin số 2: 'Khuyến cáo khẩn cấp từ Bộ Y tế: Cách ly tuyệt đối khu vực có ca nghi nhiễm vi-rút lạ tại Hà Nội.' (Nguồn: Tài khoản cá nhân ẩn danh trên Tiktok)",
    isFake: true,
    feedback: "CHÍNH XÁC. Tin giả cực kỳ nguy hại gây hoang mang dư luận. Hãy luôn kiểm chứng tại các nguồn báo chí chính thống."
  },
  {
    text: "Tin số 3: 'Bộ Ngoại giao Việt Nam ra công hàm phản đối hành vi vi phạm chủ quyền trên biển Đông của tàu nước ngoài.' (Nguồn: Báo Nhân Dân / VTV)",
    isFake: false,
    feedback: "CHÍNH XÁC. Đây là nguồn tin chính thống, có độ uy tín cao, phát ngôn chính thức của nhà nước."
  }
];
let currentQuizIdx = 0;
let quizScore = 0;

function initStep2() {
  const headline = document.getElementById("quiz-headline");
  const btnReal = document.getElementById("quiz-btn-real");
  const btnFake = document.getElementById("quiz-btn-fake");
  const scoreElem = document.getElementById("quiz-score");
  const stepCard = document.getElementById("step-2-card");
  
  if (!headline) return;

  function loadQuestion() {
    if (currentQuizIdx >= quizDatabase.length) {
      headline.innerText = "CHÚC MỪNG! BẠN ĐÃ ĐẠT 3/3 ĐIỂM TRUY VẾT TIN TỨC.";
      btnReal.style.display = "none";
      btnFake.style.display = "none";
      
      stepCard.classList.add("completed");
      completedSteps[2] = true;
      synth.playSuccess();
      
      // Unlock Step 3
      unlockStep(3);
      return;
    }

    const q = quizDatabase[currentQuizIdx];
    headline.innerText = q.text;
    scoreElem.innerText = `${quizScore}/${quizDatabase.length} CHÍNH XÁC`;
  }

  function handleAnswer(answerIsFake) {
    const q = quizDatabase[currentQuizIdx];
    if (q.isFake === answerIsFake) {
      synth.playSuccess();
      quizScore++;
      alert(`[XÁC THỰC THÀNH CÔNG] \n${q.feedback}`);
    } else {
      synth.playFail();
      alert(`[THẤT BẠI] \nNội dung này là ${q.isFake ? "TIN GIẢ" : "TIN XÁC THỰC"}. ${q.feedback}`);
    }
    currentQuizIdx++;
    loadQuestion();
  }

  btnReal.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!completedSteps[1]) return;
    handleAnswer(false);
  });

  btnFake.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!completedSteps[1]) return;
    handleAnswer(true);
  });

  loadQuestion();
}

// Step 3: Green Zone Checklist Diagnostic
function initStep3() {
  const checkboxes = document.querySelectorAll(".checklist-widget input[type='checkbox']");
  const fill = document.getElementById("security-meter-fill");
  const num = document.getElementById("security-percent");
  const stepCard = document.getElementById("step-3-card");

  if (checkboxes.length === 0) return;

  checkboxes.forEach(box => {
    box.addEventListener("change", () => {
      synth.playClick();
      
      // Calculate checked percentage
      const total = checkboxes.length;
      const checked = document.querySelectorAll(".checklist-widget input[type='checkbox']:checked").length;
      const percent = Math.round((checked / total) * 100);

      fill.style.width = `${percent}%`;
      num.innerText = `${percent}%`;

      // Change fill color depending on rating
      if (percent < 35) {
        fill.style.backgroundColor = "var(--secondary-color)"; // Red Alert
      } else if (percent < 70) {
        fill.style.backgroundColor = "#ffc107"; // Yellow Warning
      } else {
        fill.style.backgroundColor = "var(--primary-color)"; // Green Safe Zone
      }

      if (checked === total) {
        stepCard.classList.add("completed");
        completedSteps[3] = true;
        synth.playSuccess();
        
        // Final evaluation
        setTimeout(() => {
          synth.playSuccess();
          alert("======= THÔNG BÁO QUÂN SỰ =======" + 
                "\nChúc mừng chiến sĩ! Đồng chí đã hoàn thành tất cả các khóa huấn luyện tác chiến thông tin." +
                "\nHãy mang tinh thần tự tôn dân tộc và tư duy sắc bén này để bảo vệ biên cương số của Tổ quốc!");
        }, 600);
      } else {
        stepCard.classList.remove("completed");
        completedSteps[3] = false;
      }
    });
  });
}

function unlockStep(stepNum) {
  activeStep = stepNum;
  const card = document.getElementById(`step-${stepNum}-card`);
  if (card) {
    card.classList.add("active");
    card.style.opacity = "1";
    card.style.pointerEvents = "auto";
    
    // play unlock alert sound
    synth.playSuccess();
  }
}

// Hover audio triggers for buttons and interactive items
function initHoverAudio() {
  const items = document.querySelectorAll("a, button, .bento-card, .handbook-step-card, .checklist-item");
  items.forEach(i => {
    i.addEventListener("mouseenter", () => {
      synth.playHover();
    });
  });
}

// Setup background audio enable HUD control
function initAudioHUDToggle() {
  const muteBtn = document.getElementById("mute-btn");
  if (!muteBtn) return;
  
  muteBtn.addEventListener("click", () => {
    const isMuted = synth.toggleMute();
    if (isMuted) {
      muteBtn.classList.add("active");
      muteBtn.innerHTML = `<span class="material-symbols-outlined">volume_off</span>`;
    } else {
      muteBtn.classList.remove("active");
      muteBtn.innerHTML = `<span class="material-symbols-outlined">volume_up</span>`;
    }
  });
}

// Typewriter title animation
function initTypewriterTitle() {
  const container = document.getElementById("typing-title");
  if (!container) return;

  const text = "Giữ vững chủ quyền số bằng tự tôn dân tộc";
  let charIndex = 0;
  
  // Clear container but keep a cursor span
  container.innerHTML = `<span class="typewriter-cursor"></span>`;
  const cursor = container.querySelector(".typewriter-cursor");

  // Typewriting speed
  const typingSpeed = 60; // ms per char

  // Delay before typing starts
  setTimeout(() => {
    const typingInterval = setInterval(() => {
      if (charIndex < text.length) {
        // Insert character before the cursor
        const charNode = document.createTextNode(text.charAt(charIndex));
        container.insertBefore(charNode, cursor);
        charIndex++;
      } else {
        clearInterval(typingInterval);
      }
    }, typingSpeed);
  }, 600); // Trigger after hero starts fading in
}

// System Init on DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  initAudioHUDToggle();
  initHoverAudio();
  initTerminal();
  initCounters();
  initDetailsToggle();
  initVideoHUD();
  initTypewriterTitle();
  
  // Set initial step locks
  document.getElementById("step-2-card").style.opacity = "0.4";
  document.getElementById("step-2-card").style.pointerEvents = "none";
  document.getElementById("step-3-card").style.opacity = "0.4";
  document.getElementById("step-3-card").style.pointerEvents = "none";
  
  initStep1();
  initStep2();
  initStep3();
});
