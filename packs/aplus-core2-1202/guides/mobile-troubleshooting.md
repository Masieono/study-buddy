# Deep Dive — Troubleshooting Mobile OS & Apps

Covers **mobile OS and application troubleshooting** (Objective 3.2) and **mobile OS/application security troubleshooting** (Objective 3.3) for the CompTIA A+ Core 2 220-1202 V15 objectives, document version 4.0.

> **Exam-depth note:** Expect scenario questions that ask for the most likely cause or the best first action. Begin with the least disruptive relevant check, protect user data, and escalate only when simpler fixes fail.

---

## Part 1 — Mobile OS and application issues (3.2)

### Application failures

| Symptom | Useful first checks and actions |
|---|---|
| **Application fails to launch** | Force-close and reopen; verify storage and account access; update the app and OS; reinstall from a trusted store if needed |
| **Application fails to close or crashes** | Force-close; restart the device; update; clear app cache/data where supported; reinstall if isolated to one app |
| **Application fails to update** | Check connectivity, free storage, store/account authentication, OS compatibility, and whether automatic/manual updates are allowed |
| **Application fails to install** | Check storage, OS/version requirements, trusted source and policy restrictions; remove a partial download before retrying |
| **Slow to respond** | Close other apps; check storage and pending updates; restart; identify whether one app or the whole OS is affected |

### OS and device symptoms

| Symptom | Useful first checks and actions |
|---|---|
| **OS fails to update** | Verify supported device/version, battery/power, storage, network access, date/time, and update policy |
| **Battery-life issue** | Review battery usage by app, background activity, radio use, display settings, signal strength, and pending updates |
| **Random reboots** | Update OS/apps; check storage and recently installed apps; back up before reset or restore |
| **Bluetooth issue** | Confirm Bluetooth and discoverability; check range; forget/re-pair; restart both devices |
| **Wi-Fi issue** | Confirm Wi-Fi/airplane-mode state; forget and rejoin; verify credentials and network; restart device/network equipment |
| **NFC issue** | Confirm NFC is enabled, the devices are positioned within very short range, and the app/service supports the interaction |
| **Screen does not autorotate** | Check orientation lock/auto-rotate first; restart the affected app or device if the setting is correct |

### Practical escalation order

1. Verify the relevant setting, connectivity, account, storage, and compatibility.
2. Force-close and reopen the affected app.
3. Restart the device.
4. Update the application and OS.
5. Clear app cache/data where supported or reinstall from a trusted source.
6. Back up data, then reset or restore only when justified.

---

## Part 2 — Mobile OS and application security issues (3.3)

### Security concerns

| Concern | Why it matters | Response |
|---|---|---|
| **Unofficial application source/store** | Bypasses normal publisher and store review | Remove suspect apps; use an approved store/source |
| **Developer mode** | Can permit testing features or installation paths that weaken normal restrictions | Disable unless specifically authorized and needed |
| **Root access/jailbreak** | Removes platform controls and grants elevated access | Treat as noncompliant on managed devices; restore approved configuration |
| **Unauthorized or malicious app** | May steal data, display ads, or change settings | Review permissions; uninstall; update and scan; restore if trust cannot be established |
| **Application spoofing** | A fake app imitates a trusted app to steal data or credentials | Verify publisher/source; remove the fake; change exposed credentials |

### Common symptoms

| Symptom | What it can indicate |
|---|---|
| **High network traffic or data-usage alert** | Unexpected background transfer or exfiltration |
| **Degraded response time** | A malicious or unauthorized app consuming resources |
| **Limited or no internet connectivity** | Malicious configuration, proxy/VPN/profile, or unauthorized app interference |
| **High number of ads** | Adware or a potentially unwanted application |
| **Fake security warnings** | Scareware or a malicious web/app prompt |
| **Unexpected application behavior** | Excessive permissions, spoofing, compromise, or corruption |
| **Leaked personal files/data** | Unauthorized access or exfiltration |

### Response pattern

1. Identify recent application, profile, permission, or configuration changes.
2. Disconnect from sensitive services or networks if active compromise is suspected.
3. Remove unauthorized applications and profiles; revoke unnecessary permissions.
4. Update the OS and approved applications; run supported endpoint protection.
5. Change exposed credentials from a known-clean device.
6. Restore from a known-good backup or reset when system trust cannot be established.
7. Re-enroll managed devices and verify policy compliance.

---

## Rapid self-test

1. A payment app cannot communicate with a tap terminal, but Wi-Fi and Bluetooth work. What should you check? → **NFC**.
2. The display will not rotate. What is the first setting to check? → **Orientation lock/auto-rotate**.
3. An app copies a bank's name and icon. What is this? → **Application spoofing**.
4. Unexpected data usage plus degraded response suggests what? → An **unauthorized or malicious application**.
5. What should you verify when an app will not install? → **Storage, OS compatibility, trusted source, and policy restrictions**.

*Scope aligned to the official CompTIA A+ Core 2 (220-1202) V15 Exam Objectives, document version 4.0 (reviewed July 2026).*
