/**
 * NEXUS // EMOTION_CORE_v1.5_VOICE_COMMANDS
 * Real-Time Facial Analytics, Dynamic Audio Synthesis & Voice Command Controller
 */

const video = document.getElementById('webcam');
const statusText = document.getElementById('status');
const gallery = document.getElementById('gallery');
const galleryEmptyText = document.getElementById('gallery-empty');
const captureCanvas = document.getElementById('capture-canvas');

// State control tracking matrices
let lastSpokenEmotion = "";
let speechCooldownActive = false;
let autoCaptureCooldown = false;

// Speech Recognition Global Setup
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition;
let isListening = false;

// Global tracking variables for the voice status command readout
let currentGlobalEmotion = "neutral";
let currentGlobalConfidence = 0;

/**
 * 1. INITIALIZATION: Load weights into active browser client memory threads
 */
async function loadModels() {
    try {
        statusText.innerText = "CONNECTING_TO_NEURAL_GRID...";
        const MODEL_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights';
        
        await Promise.all([
            faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
            faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
        ]);
        
        statusText.innerText = "CORE_LOADED // AUTHENTICATING_HARDWARE...";
        startVideo();
    } catch (error) {
        statusText.innerText = "CRITICAL_ERROR // FAILED_TO_INITIALIZE_MODELS";
        console.error(error);
    }
}

/**
 * 2. HARDWARE HANDSHAKE: Activate webcam stream profile capture channel
 */
function startVideo() {
    navigator.mediaDevices.getUserMedia({ video: {} })
        .then(stream => {
            video.srcObject = stream;
            statusText.innerText = "SYSTEM_ACTIVE // TRACKING_FACIAL_MATRICES";
            
            // Send a blank sound wave block to pre-authenticate the browser's audio state
            const bootVoice = new SpeechSynthesisUtterance("");
            window.speechSynthesis.speak(bootVoice);
        })
        .catch(err => {
            statusText.innerText = "ACCESS_DENIED // WEBCAM_STREAM_NOT_FOUND";
            console.error("Webcam Request Denied: ", err);
        });
}

/**
 * 3. MAIN RUNTIME LOOP: Process image input vectors and pipe data downstream
 */
video.addEventListener('play', () => {
    const canvas = faceapi.createCanvasFromMedia(video);
    document.querySelector('.video-wrapper').append(canvas);
    
    const displaySize = { width: video.width, height: video.height };
    faceapi.matchDimensions(canvas, displaySize);

    const modelExecutionOptions = new faceapi.TinyFaceDetectorOptions({
        inputSize: 320, 
        scoreThreshold: 0.45
    });

    let isProcessing = false;

    setInterval(async () => {
        if (isProcessing) return; 
        isProcessing = true;

        const detections = await faceapi.detectAllFaces(video, modelExecutionOptions).withFaceExpressions();
        const resizedDetections = faceapi.resizeResults(detections, displaySize);
        
        canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
        faceapi.draw.drawDetections(canvas, resizedDetections);

        if (detections.length > 0) {
            const expressions = detections[0].expressions;
            const targetEmotions = ['happy', 'neutral', 'sad', 'surprised', 'angry'];
            
            let dominantEmotion = "neutral";
            let maxConfidence = 0;

            requestAnimationFrame(() => {
                targetEmotions.forEach(emotion => {
                    const confidence = expressions[emotion];
                    const percentage = (confidence * 100).toFixed(1);
                    
                    document.getElementById(`pct-${emotion}`).innerText = `${percentage}%`;
                    document.getElementById(`bar-${emotion}`).style.width = `${percentage}%`;

                    if (confidence > maxConfidence) {
                        maxConfidence = confidence;
                        dominantEmotion = emotion;
                    }
                });

                // Save current states globally so the voice command engine can read them anytime
                currentGlobalEmotion = dominantEmotion;
                currentGlobalConfidence = maxConfidence;

                // --- OPTIMIZED DYNAMIC THRESHOLD BARRIERS ---
                let confidenceFloor = 0.75; 
                if (dominantEmotion === 'sad' || dominantEmotion === 'angry') {
                    confidenceFloor = 0.50; 
                }

                if (maxConfidence > confidenceFloor) {
                    handleThemeShift(dominantEmotion);
                    
                    // Passing maxConfidence down to calculate adaptive voice modulations
                    handleVoiceFeedback(dominantEmotion, maxConfidence);
                    
                    if ((dominantEmotion === 'surprised' || dominantEmotion === 'angry' || dominantEmotion === 'happy' || dominantEmotion === 'sad') && !autoCaptureCooldown) {
                        takeSnapshot(dominantEmotion, maxConfidence);
                    }
                } else {
                    if (dominantEmotion === 'neutral') {
                        lastSpokenEmotion = ""; 
                    }
                    handleThemeShift("neutral");
                }
            });
        } else {
            lastSpokenEmotion = "";
            requestAnimationFrame(() => handleThemeShift("neutral"));
        }
        
        isProcessing = false; 
    }, 66); 
});

/**
 * FEATURE MODULE A: DYNAMIC CYBERPUNK THEME SHIFTER
 */
function handleThemeShift(emotion) {
    const html = document.getElementById('app-html');
    const indicator = document.getElementById('status-indicator');
    const title = document.getElementById('app-title');
    const telemetry = document.getElementById('telemetry-icon');

    html.className = "h-full transition-colors duration-500 ";
    indicator.className = "w-3 h-3 rounded-full animate-pulse transition-all duration-300 ";
    title.className = "text-xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r transition-all duration-500 ";

    if (emotion === 'angry') {
        html.classList.add("bg-rose-950/40");
        indicator.classList.add("bg-rose-500", "shadow-[0_0_12px_#f43f5e]");
        title.classList.add("from-rose-500", "to-red-700");
        telemetry.className = "fa-solid fa-radiation text-rose-500";
    } else if (emotion === 'sad') {
        html.classList.add("bg-indigo-950/40");
        indicator.classList.add("bg-blue-500", "shadow-[0_0_12px_#3b82f6]");
        title.classList.add("from-blue-500", "to-indigo-700");
        telemetry.className = "fa-solid fa-cloud-showers-heavy text-blue-500";
    } else if (emotion === 'happy') {
        html.classList.add("bg-emerald-950/20");
        indicator.classList.add("bg-emerald-400", "shadow-[0_0_12px_#34d399]");
        title.classList.add("from-emerald-400", "to-teal-600");
        telemetry.className = "fa-solid fa-bolt text-emerald-400";
    } else if (emotion === 'surprised') {
        html.classList.add("bg-amber-950/30");
        indicator.classList.add("bg-amber-400", "shadow-[0_0_12px_#fbbf24]");
        title.classList.add("from-amber-400", "to-yellow-600");
        telemetry.className = "fa-solid fa-circle-exclamation text-amber-400";
    } else {
        html.classList.add("bg-slate-950");
        indicator.classList.add("bg-cyan-400", "shadow-[0_0_8px_#22d3ee]");
        title.classList.add("from-cyan-400", "to-blue-500");
        telemetry.className = "fa-solid fa-chart-simple text-cyan-400";
    }
}

/**
 * FEATURE MODULE B: WARM & FRIENDLY DYNAMIC PITCH AUDIO MODULE
 */
function handleVoiceFeedback(emotion, confidence) {
    if (speechCooldownActive || emotion === lastSpokenEmotion || emotion === 'neutral') return;

    const friendlyPhrases = {
        happy: "Awesome! Love to see that smile. Keep up the great energy.",
        sad: "Hey, head up. Take it easy on yourself today, you're doing great.",
        surprised: "Oh! Wow, that caught you off guard, didn't it?",
        angry: "Take a deep breath. Let's take a pause and keep things smooth."
    };

    if (friendlyPhrases[emotion]) {
        speechCooldownActive = true;
        lastSpokenEmotion = emotion;

        try {
            window.speechSynthesis.cancel(); 

            const utterance = new SpeechSynthesisUtterance(friendlyPhrases[emotion]);
            const voices = window.speechSynthesis.getVoices();
            
            const friendlyVoice = voices.find(voice => 
                voice.name.includes('Natural') || 
                voice.name.includes('Google US English') ||
                voice.name.includes('Microsoft Zira') || 
                voice.name.includes('Hazel')
            ) || voices.find(voice => voice.lang.startsWith('en')) || voices[0];

            if (friendlyVoice) {
                utterance.voice = friendlyVoice;
            }

            // --- DYNAMIC PARAMETER MODULATION CONTEXT ---
            if (emotion === 'happy' || emotion === 'surprised') {
                utterance.pitch = 0.95 + (confidence * 0.25); // Sounds lighter and up-beat
                utterance.rate = 0.90 + (confidence * 0.15);  
            } else if (emotion === 'sad' || emotion === 'angry') {
                utterance.pitch = 1.10 - (confidence * 0.15); // Sounds calm, soft, and gentle
                utterance.rate = 1.00 - (confidence * 0.10);  
            }

            utterance.volume = 0.95;

            utterance.onend = () => {
                setTimeout(() => { speechCooldownActive = false; }, 4000); 
            };

            window.speechSynthesis.speak(utterance);

        } catch (err) {
            console.error("Audio Core Exception: ", err);
            speechCooldownActive = false;
        }
    }
}

/**
 * FEATURE MODULE C: IMAGE SNAPSHOT GALLERY GENERATOR
 */
function takeSnapshot(emotion, score) {
    autoCaptureCooldown = true;
    
    if (galleryEmptyText && document.getElementById('gallery-empty')) {
        document.getElementById('gallery-empty').remove();
    }

    const ctx = captureCanvas.getContext('2d');
    ctx.clearRect(0, 0, captureCanvas.width, captureCanvas.height);
    ctx.save();
    ctx.translate(captureCanvas.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(video, 0, 0, captureCanvas.width, captureCanvas.height);
    ctx.restore();

    const dataUrl = captureCanvas.toDataURL('image/png');
    const container = document.createElement('div');
    container.className = "bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-md text-center p-1 transform transition-all duration-300 hover:border-slate-700";
    
    let badgeColor = emotion === 'happy' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                     emotion === 'angry' ? 'bg-rose-500/20 text-rose-400 border-rose-500/30' : 
                     emotion === 'sad' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                     'bg-amber-500/20 text-amber-400 border-amber-500/30';

    container.innerHTML = `
        <img src="${dataUrl}" class="w-full h-24 object-cover rounded-lg border border-slate-950">
        <div class="py-1.5 px-1">
            <span class="text-[9px] font-bold px-2 py-0.5 border rounded-full uppercase tracking-wider ${badgeColor}">
                ${emotion}
            </span>
            <div class="text-[8px] text-slate-500 mt-1">${(score * 100).toFixed(0)}% CONFIDENCE</div>
        </div>
    `;

    gallery.insertBefore(container, gallery.firstChild);

    if (gallery.children.length > 6) {
        gallery.removeChild(gallery.lastChild);
    }

    setTimeout(() => { autoCaptureCooldown = false; }, 5000);
}

/**
 * FEATURE MODULE D: VOICE COMMAND CONTROLLER CORE
 */
/**
 * FEATURE MODULE D: VOICE COMMAND CONTROLLER CORE (AUTO-RECOVERY PACK)
 */
function initVoiceCommands() {
    if (!SpeechRecognition) {
        console.warn("Speech Recognition API not supported in this browser engine.");
        return;
    }

    recognition = new SpeechRecognition();
    recognition.continuous = true; 
    recognition.interimResults = false; 
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
        const lastIndex = event.results.length - 1;
        const command = event.results[lastIndex][0].transcript.trim().toLowerCase();
        
        console.log(`🎙️ Voice Command Detected: "${command}"`);
        handleVoiceCommand(command);
    };

    recognition.onend = () => {
        // If the server cut the line, force-restart it after a tiny 1-second recovery window
        if (isListening) {
            setTimeout(() => {
                try { 
                    recognition.start(); 
                    console.log("🎙️ Microphone re-connected and listening...");
                } catch (e) { 
                    // Suppress message if already running
                }
            }, 1000);
        }
    };

    recognition.onerror = (err) => {
        console.warn("Speech recognition framework notice: ", err.error);
        
        // If it's a network error, temporarily shut down and let onend handle the clean boot
        if (err.error === 'network') {
            try { recognition.stop(); } catch(e) {}
        }
    };

    isListening = true;
    try {
        recognition.start();
        console.log("🎙️ Vocal Command Matrix online. Mic tracking active.");
    } catch(e) {
        console.error("Initial mic start blocked: ", e);
    }
}

/**
 * VOICE COMMAND ROUTER MATRIX
 */
function handleVoiceCommand(phrase) {
    // 1. "CAPTURE" COMMAND
    if (phrase.includes("capture") || phrase.includes("snapshot")) {
        takeSnapshot(currentGlobalEmotion, currentGlobalConfidence);
        
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance("Image captured."));
    }
    
    // 2. "CLEAR" COMMAND
    else if (phrase.includes("clear") || phrase.includes("reset") || phrase.includes("wipe")) {
        gallery.innerHTML = '';
        
        const emptyMsg = document.createElement('p');
        emptyMsg.id = "gallery-empty";
        emptyMsg.className = "text-xs text-slate-600 italic col-span-full py-4 text-center";
        emptyMsg.innerText = "No snapshots captured yet. Trigger an emotion or say 'capture' to test.";
        gallery.appendChild(emptyMsg);
        
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance("Gallery cleared."));
    }
    
    // 3. "STATUS" COMMAND
    else if (phrase.includes("status") || phrase.includes("report") || phrase.includes("check")) {
        window.speechSynthesis.cancel();
        
        let statusText = `Current emotion is ${currentGlobalEmotion} at ${(currentGlobalConfidence * 100).toFixed(0)} percent confidence.`;
        if (currentGlobalEmotion === 'neutral') {
            statusText = `Currently tracking a neutral baseline reading. System status optimal.`;
        }
        
        const statusUtterance = new SpeechSynthesisUtterance(statusText);
        statusUtterance.pitch = 1.15;
        statusUtterance.rate = 1.0;
        window.speechSynthesis.speak(statusUtterance);
    }
}

// 5. SYSTEM TIMESTAMP METRIC CLOCK
setInterval(() => {
    const now = new Date();
    document.getElementById('timestamp').innerText = `SYS_TIME // ${now.toLocaleTimeString()}`;
}, 1000);

// Initialize voice roster loading callbacks safely
if (typeof speechSynthesis !== 'undefined' && speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// Fire up both engines on load
loadModels();
initVoiceCommands();