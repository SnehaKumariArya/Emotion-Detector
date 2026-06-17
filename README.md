# 🪐 NEXUS // COGNITIVE EMOTION TELEMETRY & VOICE CONTROL PROTOCOL

[![Engine](https://img.shields.io/badge/Engine-Vanilla%20JS-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![ML Core](https://img.shields.io/badge/ML%20Framework-face--api.js-blueviolet.svg)](https://github.com/justadudewhohacks/face-api.js)
[![Styling](https://img.shields.io/badge/UI%20Framework-Tailwind%20CSS%20v4-ED1C24.svg)](https://tailwindcss.com)
[![Deployment](https://img.shields.io/badge/Context-Local%20Secure%20Server-green.svg)](http://localhost:8000)

NEXUS is an enterprise-grade, client-side facial expression analysis dashboard. By leveraging compressed weights from deep Convolutional Neural Networks (CNNs), the application executes high-frequency frame inference entirely within the browser sandbox. The platform features an automated reactive state-machine UI, an adaptive voice synthesis modulator, and an asynchronous local voice keyword controller.

---

## 🦾 System Architecture & Core Modules

### 1. Convolutional Neural Network (CNN) Edge Inference Pipeline
The platform mounts a highly optimized `requestAnimationFrame` render loop coupled with a dual-tiered execution throttle (`setInterval` locked at `66ms` boundaries to protect memory overhead). 
* **Input Layer:** `320px` responsive canvas projection matrices.
* **Inference Core:** `faceapi.nets.tinyFaceDetector` + `faceapi.nets.faceExpressionNet`.
* **Execution Interval:** `~15 Hz` frame telemetry updates for immediate visual feedback.

### 2. Reactive State-Machine UI
UI state mutations are entirely decoupled from the rendering tree. Based on classification outputs, the framework dynamically adjusts DOM node class profiles to match corresponding emotional frequencies:
* 🔴 **Threat Matrix (Angry):** Deep rose accents, high-frequency pulsing indicators.
* 🔵 **Low Mood Protocol (Sad):** Cool indigo themes, steady state blue telemetry.
* 🟢 **Optimal Equilibrium (Happy):** Low-opacity emerald active workspace environments.
* 🟡 **Anomalous Spike (Surprised):** High-contrast amber warnings.

### 3. Adaptive Speech Synthesis Modulator
Bypasses basic static configurations to calculate audio inflection arrays on the fly. Real-time classification confidence parameters ($c \in [0.0, 1.0]$) map directly to active speech synthesis variables:
* **High-Confidence Positives ($Happy$/$Surprised$):** Pitch and speech rate scale lineally up to $+25\%$ to simulate natural human engagement.
* **High-Confidence Negatives ($Sad$/$Angry$):** Voice pitch falls dynamically to a deep, soft tone to reduce acoustic intensity.

### 4. Fault-Tolerant Voice Command Router
Monitors persistent microphone capture arrays using the browser's local Web Speech API (`webkitSpeechRecognition`). Handles native browser network interrupts via a 1000ms automated recovery loop to ensure non-blocking operation.

---

## 📋 Vocal Keyword Control Matrix

The system continuously processes incoming voice streams against a specific lexical mapping protocol to execute localized operations:

| Voice Command Keyword | Target Subroutine Triggered | System Verbal Confirmation Response |
| :--- | :--- | :--- |
| `“capture”` / `“snapshot”` | `takeSnapshot()` Canvas Frame Sync | `"Image captured."` |
| `“status”` / `“report”` | Global State Classification Metrics Dump | `"Current emotion is [Emotion] at [X]% confidence."` |
| `“clear”` / `“reset”` | `gallery.innerHTML` Virtual Node Flush | `"Gallery cleared."` |

---

## 🛠️ Technical Specification & Dependencies

```text
📁 emotion-detector/
├── 📄 index.html          # Shell Layer & Grid UI Template
├── 📄 style.css           # Tailwind CSS v4 Configuration & Pipeline Overrides
├── 📄 script.js          # Core JavaScript / CNN Execution & Telemetry Router
└── 📄 .gitignore          # Environment/VCS Component Filter Matrix

* **ML Model Weight Engine:** `face-api.js` (TensorFlow.js execution runtime)
* **Iconographic Tokens:** FontAwesome 6 Core Asset Kits
* **Audio Interconnects:** Native HTML5 `SpeechSynthesis` & `SpeechRecognition` engines

---

## 🚀 Local Deployment Engineering

Because the software initializes device tracking layers and fetches cross-origin model weight partitions, it must operate within a secure web server context (`http://localhost`) rather than a simple layout directory (`file:///`).

### 1. Project Directory Initialization
Clone and change directory into your local runtime space:
```bash
git clone [https://github.com/YOUR_GITHUB_USERNAME/emotion-detector.git](https://github.com/YOUR_GITHUB_USERNAME/emotion-detector.git)
cd emotion-detector