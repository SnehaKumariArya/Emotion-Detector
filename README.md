# 🪐 NEXUS // EMOTION_CORE v1.5

A futuristic, highly responsive real-time AI Facial Analytics Dashboard built using vanilla JavaScript, Tailwind CSS v4, and `face-api.js`. The system performs client-side convolutional neural network inference directly inside the browser window to capture emotional baselines, shift interface states dynamically, and execute vocal telemetry readouts.

## ⚡ Features
- **Real-Time Edge Inference:** Runs a lightweight 320px neural mesh grid via `face-api.js` for zero-latency facial tracking.
- **Dynamic CSS State Machine:** Smoothly shifts theme environments (Emerald, Indigo, Rose, Amber) based on the user's active emotional baseline.
- **Adaptive Speech Synthesis Engine:** Utilizes local speech engines to provide conversational audio feedback, automatically adjusting pitch and rate on the fly based on facial matrix confidence scores.
- **Local Voice Command Controller:** Actively handles mic streaming inputs via the browser's native Web Speech API, recognizing execution flags: `capture`, `status`, and `clear`.
- **Fault-Tolerant Auto-Recovery:** Restarts the audio input streaming threads automatically if network drops or browser locks occur.

## 🛠️ Tech Stack
- **Frontend Layer:** HTML5, Tailwind CSS v4, FontAwesome 6
- **AI Core Module:** `face-api.js` (TensorFlow.js backend)
- **Voice System:** Native Web Speech API (`SpeechSynthesis` & `webkitSpeechRecognition`)

## 🚀 Local Deployment Execution
1. Clone this repository to your environment.
2. Initialize a local development HTTP server from the root project directory:
   ```bash
   python -m http.server 8000
3. Open your browser and navigate to: http://localhost:8000
4. Set browser site permissions for Camera, Microphone, and Sound to Allow.

---

## 🚀 Step 3: Git Command Push Matrix

Open your terminal in VS Code (where your server is running, or hit `Ctrl + C` to temporarily stop the server) and run these commands to initialize Git and send it to the cloud:

```bash
# 1. Initialize Git in your folder
git init

# 2. Stage all your clean files (HTML, CSS, JS, .gitignore, README)
git add .

# 3. Commit the code to your local timeline
git commit -m "feat: complete interactive AI emotion detector with voice command routing"

# 4. Rename your default branch to main
git branch -M main