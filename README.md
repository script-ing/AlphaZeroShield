<div align="center">
  <br>
  <h1>🛡️ Aegis-SOC</h1>
  <p><b>Zero-Trust Security Operations Center Dashboard</b></p>
  <p><code>DEVELOPED BY SCRIPT_ING</code></p>
  <br>

![Main Dashboard](assets/protect1.png)

</div>

---

**Aegis-SOC** is a client-side cybersecurity threat intelligence dashboard. Operating completely without a backend, it utilizes offline Information Theory heuristics, real-time Open Source Intelligence (OSINT) geolocation tracking, and dynamic API integrations to assess network risk profiles on malicious domains and IP addresses. 

This tool serves as an interactive demonstration of deep packet inspection concepts, network route tracking, and full-stack frontend architecture (including IndexedDB Persistent Storage).

## 🚀 Key Features & Architecture

### 1. Information Theory & Heuristics (No False "ML")
The core logic script never trusts the target immediately. Running completely natively in the browser, the Engine calculates the **Shannon Entropy** ($`H(X)`$) on standard URLs to proactively isolate Domain Generation Algorithms (DGA) used by botnets. 

The engine utilizes the standard Information Theory entropy formula:
```math
H(X) = - \sum_{i=1}^{n} P(x_i) \log_2 P(x_i)
```

It further analyzes the Unified Resource Identifier (URI) for Null Byte (`%00`) injection exploits, Hex-obfuscated IPs (`0x7f...`), and Homograph IDN (Punycode `xn--`) attacks natively without external database reliance.

### 2. Persistent Threat Database (IndexedDB)
Aegis-SOC leverages the browser's native **IndexedDB API** to maintain a persistent Historical Threat Database. Scans are transacted and stored asynchronously, allowing SOC analysts to review historical anomaly reports without a centralized backend server.

### 3. Hexadecimal Payload Extraction (Simulated DPI)
A custom-built HTML5 rendering engine performs a visual simulation of Deep Packet Inspection (DPI) by extracting string payloads and burying them inside mathematically randomized hexadecimal memory arrays.

![Hex Dump View](assets/protect3.png)

### 4. Asymmetric Intelligence Polling (VT / AbuseIPDB)
A complete pipeline built on asynchronous ES6 Promises concurrently queries **VirusTotal** and **AbuseIPDB** API databases through CORS-busting mechanisms. It multiplexes the requests and evaluates vendor flagging, reducing 90 individual security responses into a mathematical 0-100 `CRITICALITY` score displayed on a UI ASCII matrix.

### 5. Enterprise BGP / Geoint Simulator
An active network listener reaches out to external GeoIP databases to isolate Country, ASN, and Datacenter hosting status. If the external intelligence fails, the system triggers a localized simulated fallback caching mechanism mapped to a high-risk AS.

![Network Traceroute](assets/protect2.png)

## 🔑 Configuration & API Keys
While Aegis-SOC features a fully functional "Mock Mode" for safe demonstrations, you can attach live intelligence feeds:
1. Obtain an API Key from [VirusTotal](https://www.virustotal.com/) and [AbuseIPDB](https://www.abuseipdb.com/).
2. Enter them into the `OPERATIONS_CONFIG` panels at the bottom of the Aegis-SOC dashboard. 
3. Keys are saved securely to your browser's local sandbox `localStorage` and act as proxy-headers for live scans.

## 💻 Running the Assessment Sandbox
Because Aegis-SOC is designed to operate on strict Zero-Trust boundaries, running it requires absolutely no server setup or Node.js environment. 

1. `git clone` this repository locally.
2. Double click the `index.html` file into any modern web browser.
3. Aegis-SOC automatically mounts the renderer. 
4. Input a target into the command console (e.g. `0x7f.0.0.1` or `https://xn--80ak6aa92e.com/login`) to execute the threat chain visually.

---
*Created strictly for educational demonstration and portfolio verification.*
