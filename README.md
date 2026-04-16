<div align="center">
  <br>
  <h1>🛡️ AlphaZero Shield - Enterprise</h1>
  <p><b>Advanced Zero-Trust Thread Intelligence & Geolocation Engine</b></p>
  <p><code>DEVELOPED BY SCRIPT_ING</code></p>
  <br>

![Main Dashboard](assets/protect1.png)

</div>

---

**AlphaZero Shield (V3)** is a client-side cybersecurity threat intelligence dashboard. Operating completely without a backend, it utilizes offline string heuristic algorithms (ML), real-time Open Source Intelligence (OSINT) geolocation tracking, and dynamic API integrations to assess network risk profiles on malicious domains and IP addresses. 

This tool serves as an interactive demonstration of deep packet inspection concepts, network route tracking, and frontend architecture, designed explicitly for modern Security Operations Centers (SOC).

## 🚀 Key Features & Architecture

### 1. Hexadecimal Payload Extraction (Simulated DPI)
A custom-built HTML5 rendering engine performs a visual simulation of Deep Packet Inspection (DPI) by extracting string payloads and burying them inside mathematically randomized hexadecimal memory arrays.

![Hex Dump View](assets/protect3.png)

### 2. Shannon Entropy & Heuristic Math Engine
The core logic script never trusts the target immediately. Running completely natively in the browser, the Engine calculates **Shannon Array Entropy** on standard URLs to proactively isolate Domain Generation Algorithms (DGA) used by botnets. It further analyzes the Unified Resource Identifier (URI) for Null Byte (`%00`) injection exploits, Hex-obfuscated IPs (`0x7f...`), and Homograph IDN (Punycode `xn--`) attacks natively.

### 3. Asymmetric Intelligence Polling (VT / AbuseIPDB)
A complete pipeline built on asynchronous ES6 Promises concurrently queries **VirusTotal** and **AbuseIPDB** API databases through CORS-busting mechanisms. To avoid blocking the IO thread, it multiplexes the requests and evaluates vendor flagging, reducing 90 individual security responses into a mathematical 0-100 `CRITICALITY` score displayed on a UI ASCII matrix.

### 4. Enterprise BGP / Geoint Simulator
An active network listener reaches out to external GeoIP databases to isolate Country, ASN, and Datacenter hosting status. If the external intelligence fails, the system triggers a localized simulated fallback caching mechanism mapped to a high-risk AS.

![Network Traceroute](assets/protect2.png)

## 🛠️ Stack Overview
*   **V8 Core Engine:** Pure Vanilla ES6 JavaScript (No Framework dependencies required)
*   **Structure:** Strict Component Architecture (`/core/`, `/ui/`)
*   **UI/UX:** High-Contrast Neon Terminal Aesthetic (Raw CSS, JetBrains Mono)
*   **Intelligence:** IP-API (Geo), VirusTotal, AbuseIPDB

## 💻 Running the Assessment Sandbox

Because AlphaZero Shield is designed to operate on strict Zero-Trust boundaries, running it requires absolutely no server setup or Node.js environment. 

1. `git clone` this repository locally.
2. Double click the `index.html` file into any modern web browser.
3. AlphaZero Shield automatically mounts the renderer. 
4. Input a target into the command console (e.g. `0x7f.0.0.1` or `https://xn--80ak6aa92e.com/login`) to execute the threat chain visually.

---
*Created strictly for educational demonstration and portfolio verification.*
