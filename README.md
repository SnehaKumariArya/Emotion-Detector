# 🪐 NEXUS // AI EMOTION DETECTOR & VOICE PROTOCOL

An advanced, responsive, real-time AI Facial Analytics Dashboard built using vanilla JavaScript, Tailwind CSS v4, and `face-api.js`. The application runs Convolutional Neural Network (CNN) inference directly on the client-side browser thread to capture emotional baselines, shift system theme states dynamically, and execute localized audio telemetry.

---

## ⚡ Core Features

* **Client-Side Edge Inference:** Deploys a lightweight 320px neural mesh grid via `face-api.js` for zero-latency, real-time facial expression tracking.
* **Dynamic State Machine UI:** Automatically shifts the entire system color space (Emerald Green, Indigo Blue, Rose Red, Amber Yellow) to reflect active emotional intensities.
* **Adaptive Vocal Feedback Engine:** Utilizes the browser's local Speech Synthesis pipeline to deliver natural, humanized conversational phrases, dynamically shifting speech pitch and cadence on the fly based on facial matrix confidence scores.
* **Hands-Free Voice Command Controller:** Actively processes microphone input streams locally via the native Web Speech API (`webkitSpeechRecognition`), executing dedicated functional blocks via vocal keywords:
  * `“Capture”` / `“Snapshot”` → Instantly freezes and appends the current facial frame to a live telemetry history grid.
  * `“Status”` / `“Report”` → Triggers an on-demand audio system readout detailing current emotional baselines and confidence levels.
  * `“Clear”` / `“Reset”` → Wipes the historical card gallery clean and re-injects empty tracking templates.
* **Fault-Tolerant Auto-Recovery:** Embedded error hooks catch browser `network` hiccups or streaming timeout flags, automatically re-initializing the vocal command loop within a 1-second recovery window to guarantee 100% platform uptime.

---

## 🛠️ Architecture & Tech Stack

* **Frontend Architecture:** HTML5, Tailwind CSS v4 (Futuristic Cyberpunk UI), FontAwesome 6 Icons
* **Machine Learning Engine:** `face-api.js` (Optimized TensorFlow.js weight layers running over a `requestAnimationFrame` loop)
* **Vocal Interface:** Local Web Speech API Core (`SpeechSynthesis` & `SpeechRecognition` pipelines)

---

## 🚀 Local Deployment & Execution

Since the platform initializes real-time tracking streams and neural network model buffers, it must be run within a secure local server context (`http://localhost`) rather than directly from raw files (`file:///`).

### 1. Clone the Workspace
Clone the project repository to your local directory setup:
```bash
git clone [https://github.com/YOUR_GITHUB_USERNAME/emotion-detector.git](https://github.com/YOUR_GITHUB_USERNAME/emotion-detector.git)
cd emotion-detector

### 2. Launch the Development Server
Initialize the native Python HTTP server module directly from your project directory root:

```bash
python -m http.server 8000

### 3. Initialize the Client Interface
Open your web browser and navigate to the active hosting port:

Plaintext
http://localhost:8000

### 4. Authenticate Device Permissions
When prompted by the browser framework, click Allow to unlock:

Camera (For live neural mesh face tracking)

Microphone (For local voice keyword recognition)

Sound (Change browser setting to Allow if default profile suppresses autoplay synthesis)

## 📋 System Metrics OverviewInference Pipeline Interval: ~66ms execution clock blocks (~15 frames per second matrix updates)Neural Threshold Floor: * Happy / Surprised / Neutral $\rightarrow$ 75% Confidence WallSad / Angry $\rightarrow$ 50% Confidence Wall (Optimized for quick macro-expression catching)Vocal Communication Buffer: 4-second structural safety lockouts to prevent overlapping speech synthesis collisions.