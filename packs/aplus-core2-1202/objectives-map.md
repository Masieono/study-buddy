# CompTIA A+ Core 2 (220-1202) — Objective Map & Coverage Tracker

> **Exam:** CompTIA A+ Core 2, exam code **220-1202** (V15 objectives — the current release that replaced 220-1102).
> **Format:** Up to **90 questions** — multiple-choice + **performance-based questions (PBQs)**. Passing score **700 / 900**. 90 minutes.
> **You must pass BOTH Core 1 (220-1201) and Core 2 (220-1202) to earn A+.** Core 1 ✅ done.

## Domain weights

| # | Domain | Weight |
|---|--------|-------:|
| 1.0 | Operating Systems | **28%** |
| 2.0 | Security | **28%** |
| 3.0 | Software Troubleshooting | **23%** |
| 4.0 | Operational Procedures | **21%** |

Security tied OS as the heaviest domain in this version (it was only 25% before) — budget your time accordingly.

---

## How to use this file

Mark your confidence as we go. Update the `Status` column so we can see, at a glance, where to send the next round of deep-dive work:

- ⬜ Not started
- 🟡 Reviewed, shaky
- 🟢 Confident

The interactive **index.html** study hub tracks your *measured* accuracy per objective automatically — use that data plus this self-rating to decide where we go deeper.

---

## 1.0 Operating Systems (28%)

| Obj | Title | Key topics | Status |
|-----|-------|-----------|:------:|
| 1.1 | Operating system types & purposes | Windows, Linux, macOS, ChromeOS, iPadOS/iOS, Android; NTFS, ReFS, FAT32, ext4, XFS, APFS, exFAT; EOL/update limitations; cross-OS compatibility | ⬜ |
| 1.2 | Installing & upgrading operating systems | USB/network/internet/internal/external/multiboot methods; clean, upgrade, image, remote, zero-touch, recovery/repair; GPT/MBR; compatibility and feature-update considerations | ⬜ |
| 1.3 | Microsoft Windows editions | Home, Pro, Pro for Workstations, Enterprise; domain vs workgroup, RDP, BitLocker, gpedit, RAM limits | ⬜ |
| 1.4 | Windows OS tools | Task Manager, MMC snap-ins, Device Manager, Disk Management, `services.msc`, `regedit`, System Configuration | ⬜ |
| 1.5 | Windows command line | Navigation, network, disk and file management; `cd`, `dir`, `ipconfig`, `ping`, `netstat`, `nslookup`, `net use`, `tracert`, `pathping`, `chkdsk`, `format`, `diskpart`, `md`, `rmdir`, `robocopy`, `hostname`, `net user`, `winver`, `whoami`, `gpupdate`, `gpresult`, `sfc` | ⬜ |
| 1.6 | Windows settings (Control Panel & Settings) | Internet Options, Devices/Printers, Programs, Network & Sharing, Power Options, Ease of Access, User Accounts, Windows Settings app | ⬜ |
| 1.7 | Windows networking config | Workgroup/domain, network locations, proxy, firewall config, IP addressing (static/DHCP/APIPA), network connections, metered/VPN | ⬜ |
| 1.8 | macOS | .dmg/.pkg/.app and App Store; system folders; Apple ID restrictions; backups, antivirus, updates/RSR; System Settings; Time Machine, Mission Control, Keychain, Spotlight, iCloud, Finder, Dock, Continuity, Disk Utility, FileVault, Terminal, Force Quit | ⬜ |
| 1.9 | Linux | File/filesystem, admin, package, network, information, and editor commands; `/etc/passwd`, `/etc/shadow`, `/etc/hosts`, `/etc/fstab`, `/etc/resolv.conf`; systemd, kernel, bootloader, root | ⬜ |
| 1.10 | Installing applications | CPU/RAM/storage/graphics/VRAM, external tokens, 32-/64-bit and OS compatibility; physical/ISO, package and image distribution; device/network/operational/business impact | ⬜ |
| 1.11 | Cloud productivity tools *(new in 1202)* | Email systems, cloud storage and sync/folder settings, collaboration tools, identity synchronization, licensing assignment | ⬜ |

## 2.0 Security (28%)

| Obj | Title | Key topics | Status |
|-----|-------|-----------|:------:|
| 2.1 | Physical & logical security measures | Physical barriers/access/biometrics; least privilege, Zero Trust, ACLs, MFA/OTP/TOTP, SAML/SSO, just-in-time/PAM, MDM, DLP, IAM, directory services | ⬜ |
| 2.2 | Windows security | Defender/firewall; account and login types/Windows Hello; NTFS vs. share permissions, inheritance; administrator/UAC; BitLocker/BitLocker To Go/EFS; Active Directory, OUs, GPO, groups, scripts, home folders, folder redirection | ⬜ |
| 2.3 | Wireless security | WPA2/WPA3, AES, TKIP, encryption, RADIUS, TACACS+, Kerberos, authentication methods | ⬜ |
| 2.4 | Malware | Trojan, rootkit, virus, spyware, ransomware, keylogger, boot-sector virus, cryptominer, stalkerware, fileless malware, adware/PUP; recovery console, EDR/MDR/XDR, antivirus/anti-malware, email gateway, firewall, education, reinstallation | ⬜ |
| 2.5 | Social engineering, threats & vulnerabilities | Phishing variants including QR phishing; shoulder surfing, tailgating, impersonation, dumpster diving; DoS/DDoS, evil twin, spoofing, on-path, password attacks, SQLi/XSS, BEC, supply chain; noncompliant/unpatched/unprotected/EOL/BYOD systems | ⬜ |
| 2.6 | Malware removal | **The 10-step CompTIA malware removal process (know the ORDER)** | ⬜ |
| 2.7 | Workstation security & hardening | Data-at-rest encryption; password and BIOS/UEFI protections; screen locks/logoff, PII/password protection, password managers; permissions/times/lockout/expiration; secure default admin, disable AutoRun and unused services | ⬜ |
| 2.8 | Mobile device security | Encryption, screen locks, configuration profiles; OS/app patching; endpoint protection/content filtering; locator, remote wipe/backup, failed-login restrictions; MDM, BYOD vs. corporate-owned, profile requirements | ⬜ |
| 2.9 | Data destruction & disposal | Physical destruction (shred, drill, degauss, incinerate), recycling/repurposing (erase/wipe, low-level format, standard format), certificate of destruction, outsourcing | ⬜ |
| 2.10 | SOHO network security | Default credentials, IP/content filtering, firmware, placement, UPnP, screened subnet, secure management; SSID/broadcast/encryption/guest access; unused ports and port forwarding/mapping | ⬜ |
| 2.11 | Browser security | Trusted downloads and hashing, patching, trusted extensions/plugins, password managers, certificates; pop-ups, browsing/cache/private mode, sync, ad blockers, proxy, secure DNS, feature management | ⬜ |

## 3.0 Software Troubleshooting (23%)

| Obj | Title | Key topics | Status |
|-----|-------|-----------|:------:|
| 3.1 | Troubleshooting Windows | BSOD, degraded performance, boot issues, shutdowns, services/apps, memory and USB-controller warnings, instability, no OS found, slow profiles, time drift | ⬜ |
| 3.2 | Troubleshooting mobile OS/apps | App launch/close/crash/update/install failures, slow response, OS update failure, battery issues, random reboots, Bluetooth/Wi-Fi/NFC, autorotation | ⬜ |
| 3.3 | Troubleshooting mobile security | Unofficial sources, developer mode, root/jailbreak, malicious/spoofed apps; traffic/response/data/connectivity anomalies, ads, fake warnings, unexpected behavior, leaked data | ⬜ |
| 3.4 | Troubleshooting PC security | Network access, desktop/false antivirus alerts, altered/missing/inaccessible files, unwanted OS notifications, update failures; browser pop-ups, certificate warnings, redirection, degraded performance | ⬜ |

## 4.0 Operational Procedures (21%)

| Obj | Title | Key topics | Status |
|-----|-------|-----------|:------:|
| 4.1 | Documentation & support systems | Complete ticket data and notes; inventory/CMDB, tags, procurement, warranty/licensing, assigned users; incident reports, SOPs, onboarding/off-boarding, internal/external SLAs, knowledge base | ⬜ |
| 4.2 | Change management | Rollback/backup, sandbox, responsible staff; request purpose/scope; standard/normal/emergency type; freeze/maintenance window; impact/risk, approval, implementation, peer review, acceptance | ⬜ |
| 4.3 | Backup & recovery | Full/incremental/differential/synthetic, 3-2-1 rule, on-site vs off-site, backup testing/verification, GFS rotation | ⬜ |
| 4.4 | Safety | ESD straps/mats, grounding, component storage, cable management, antistatic bags, regulations; disconnect power, lifting, fire safety, goggles, air-filter mask | ⬜ |
| 4.5 | Environmental impacts & controls | SDS/MSDS handling & disposal (battery, toner, CRT), temperature/humidity/ventilation, power surges/brownouts/blackouts, battery backup/UPS, surge suppressor | ⬜ |
| 4.6 | Privacy, licensing & policies | Chain of custody, notification, drive copy, documentation, order of volatility; DRM/EULA and valid/perpetual/personal/corporate/open-source licensing; NDA/MNDA; regulated data/retention; AUP and compliance/splash screens | ⬜ |
| 4.7 | Communication & professionalism | Professional appearance/language, active listening, meeting expectations, dealing with difficult customers, confidentiality, avoid distractions | ⬜ |
| 4.8 | Scripting | File types (`.bat`, `.ps1`, `.vbs`, `.sh`, `.py`, `.js`), use cases (basic automation, restart machines, remap drives, app install, backups, gather info), risks (unintended changes, browser/system crash) | ⬜ |
| 4.9 | Remote access | RDP, VPN, VNC, SSH, RMM, SPICE, WinRM; screen sharing, videoconferencing, file transfer and desktop management; security considerations | ⬜ |
| 4.10 | Artificial intelligence *(new in 1202)* | Application integration; appropriate-use and plagiarism policy; bias, hallucinations and accuracy; private vs. public data security, source and privacy | ⬜ |

---

*Objective structure aligned to the official CompTIA A+ Core 2 (220-1202) V15 Exam Objectives, document version 4.0 (reviewed July 2026). Sub-objective titles are paraphrased for brevity—always cross-check the current official objectives PDF.*
