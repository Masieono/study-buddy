# A+ Core 2 (220-1202) — Master Overview

The readable "spine" of the whole exam. Read it once end-to-end to build the map, then use the study hub to drill. Depth on any topic goes in `guides/` as we build those out; pure memorization lives in `cheatsheets/`.

Contents:
- [1.0 Operating Systems (28%)](#10-operating-systems-28)
- [2.0 Security (28%)](#20-security-28)
- [3.0 Software Troubleshooting (23%)](#30-software-troubleshooting-23)
- [4.0 Operational Procedures (21%)](#40-operational-procedures-21)

---

## 1.0 Operating Systems (28%)

### Operating system types (1.1)
- **Desktop/laptop:** Windows, macOS, Linux, ChromeOS. **Mobile:** iOS/iPadOS (Apple, closed), Android (open, more vendor variation).
- **Vendor life cycle:** OSes reach **end-of-life (EOL)** — no more security patches. Running EOL software is a compliance/security risk.
- **File systems:** **NTFS** (common Windows client filesystem), **ReFS** (Windows resiliency), **FAT32**, **exFAT** (cross-platform removable media), **ext4** and **XFS** (Linux), and **APFS** (macOS).

### Installing & upgrading (1.2)
- **Boot methods:** USB, optical, network/**PXE**, internal/external drive.
- **Install types:** **clean install** (wipes), **in-place upgrade** (keeps files/apps), **image deployment**, **repair/recovery**, **remote/unattended**.
- **Partition style:** **MBR** (≤2 TB, 4 primary partitions, BIOS) vs **GPT** (>2 TB, up to 128 partitions, needs **UEFI** to boot).
- Always verify **hardware/edition compatibility** and back up first.

### Windows editions (1.3)
- **Home:** consumer; **no** domain join, BitLocker, RDP host, or gpedit.
- **Pro:** adds domain join, **BitLocker**, **RDP host**, Group Policy Editor.
- **Pro for Workstations / Enterprise:** higher RAM/CPU limits and enterprise management.
- Upgrade via **in-place upgrade** (keep data) following valid **upgrade paths**; check **TPM 2.0 + UEFI Secure Boot** for Windows 11.

### Windows tools (1.4)
- **Task Manager:** processes, performance, **Startup** tab, services, users.
- **MMC snap-ins:** Device Manager, Disk Management, Local Users & Groups, Certificates, Event Viewer, Performance Monitor, Task Scheduler.
- **System Configuration (msconfig)**, **Registry Editor (regedit)**, **services.msc**, **Resource Monitor**.

### Command line (1.5) — *see cheat sheet*
Navigation (`cd`, `dir`, `md`, `rmdir`), networking (`ipconfig`, `ping`, `netstat`, `nslookup`, `net use`, `tracert`, `pathping`), disk/file management (`chkdsk`, `format`, `diskpart`, `robocopy`), information (`hostname`, `net user`, `winver`, `whoami`, `[command] /?`), and OS management (`gpupdate`, `gpresult`, `sfc`). Run as **administrator** (elevated) when required.

### Windows settings & networking (1.6, 1.7)
- **Control Panel / Settings app:** Internet Options, Devices & Printers, Programs & Features, Network & Sharing Center, Power Options, User Accounts, Ease of Access, Windows Defender Firewall.
- **Networking:** **workgroup** (peer, local accounts) vs **domain** (central AD auth). IP config: **static** vs **DHCP**; **APIPA 169.254.x.x** means DHCP failed. Configure **proxy**, **VPN**, **firewall**, **metered connection**, **network location** (public vs private).

### macOS (1.8)
Time Machine (backups), **FileVault** (full-disk encryption), **Keychain** (credentials), **Gatekeeper** (app source control), Spotlight (search), Mission Control, Disk Utility, System Settings, iCloud. Installers: `.dmg`, `.pkg`, `.app`. Package via App Store or Homebrew.

### Linux (1.9) — *see cheat sheet*
`chmod`/`chown` (permissions/ownership), `sudo`/`su` (privilege), `apt`/`dnf` (packages), `grep`, `ps`, `ls`, `pwd`, `cat`, `nano/vi`, `ip`, `dig`. Everything is a file; permissions are **rwx** for owner/group/other (e.g., `chmod 755`).

### Installing applications (1.10)
Check **system requirements** (CPU/RAM/storage/GPU), **OS compatibility** and 32- vs 64-bit, and **impact to device and network**. Install from trusted sources.

### Cloud productivity (1.11) — *new in 1202*
Configure cloud **email systems**, file **storage and sync/folder settings**, and collaboration tools such as spreadsheets, videoconferencing, presentations, word processing, and instant messaging. Understand **identity synchronization** and assigning the correct cloud-service **license** to a user.

---

## 2.0 Security (28%)

### Physical & logical security (2.1)
- **Physical:** locks, badge/**access control vestibule (mantrap)** against tailgating, bollards, biometrics, guards, cameras, cable locks, privacy screens.
- **Logical:** **principle of least privilege**, ACLs, **MFA**, group policy, MDM, strong authentication, soft/hard tokens.

### Windows security (2.2)
- **Microsoft Defender Antivirus + Windows Firewall**; Windows Security app.
- **NTFS vs share permissions:** over the network the **most restrictive** combination wins.
- **UAC** (elevation prompts), **BitLocker** (drive) / **EFS** (file) encryption.
- **Active Directory:** login scripts, home folder/folder redirection, **OUs**, **Group Policy (GPO)**, security groups.

### Wireless security (2.3)
Compare **WPA2** and **WPA3**, and recognize **TKIP** versus stronger **AES** encryption. Authentication methods in scope include **RADIUS**, **TACACS+**, **Kerberos**, and **multifactor authentication**.

### Malware (2.4)
**Trojan**, **rootkit**, **virus**, **spyware**, **ransomware**, **keylogger**, **boot-sector virus**, **cryptominer**, **stalkerware**, and **fileless malware**; also distinguish **adware** and a **potentially unwanted program (PUP)**. Detection and response tools include the recovery console, **EDR/MDR/XDR**, antivirus/anti-malware, email security gateways, software firewalls, user education, and OS reinstallation.

### Social engineering & threats (2.5)
- **People:** phishing / spear phishing / **whaling** / vishing / smishing, shoulder surfing, tailgating, dumpster diving, impersonation, **business email compromise (BEC)**.
- **Network/app:** **DoS/DDoS**, **on-path** (MITM), **zero-day**, password attacks (**brute force**, **dictionary**), insider threat, **SQL injection**, **cross-site scripting (XSS)**, supply-chain attacks.

### Malware removal (2.6) — *know the 10-step order cold*
1) Investigate/verify symptoms → 2) **Quarantine** → 3) **Disable System Restore** (Windows) → 4) **Remediate** → 5) Update anti-malware → 6) Scan/remove (Safe Mode or preinstallation environment) → 7) Reimage/reinstall if required → 8) Schedule scans & run updates → 9) **Re-enable System Restore** & create a restore point → 10) **Educate the end user**.

### Security best practices (2.7)
Strong password/account **policies** (complexity, lockout, expiration), **least privilege**, disable **AutoRun/AutoPlay**, patch/update management, restrict logins, screen locks, data encryption, end-user education.

### Mobile & embedded security (2.8)
Screen locks + **biometrics**, **MDM/MAM**, **remote wipe/lock/locate**, enforced updates, corporate email/policy, IoT/embedded hardening. Avoid rooting/jailbreaking.

### Data destruction & disposal (2.9)
- **Physical destruction:** shred, drill, **degauss** (magnetic only), incinerate.
- **Sanitize for reuse:** secure erase/wipe, low-level format. *Quick format / delete is NOT secure.*
- Get a **certificate of destruction** for compliance.

### SOHO network security (2.10)
Change **default admin credentials**, update **firmware**, configure IP/content filtering and secure management, place equipment securely, disable unnecessary **UPnP**, use a **screened subnet** where appropriate, configure SSID/encryption/guest access, and allow or forward only required ports.

### Browser security (2.11)
Use trusted sources; verify a **valid HTTPS certificate** before entering credentials; install extensions/plug-ins only from trusted stores; use a **password manager**; configure pop-up blocker, clear cache/history, and private browsing appropriately.

---

## 3.0 Software Troubleshooting (23%)

Apply the **6-step methodology** (identify → theory → test → plan/implement → verify + prevent → document).

### Windows (3.1)
Symptoms: **BSOD**/stop errors, boot failures, slow performance, services fail to start, corrupt profile, low memory/resources, spontaneous shutdown.
Investigate the listed symptoms systematically: **BSOD**, degraded performance, boot issues, frequent shutdowns, services or applications failing, low-memory and USB-controller warnings, instability, no OS found, slow profile loading, and time drift. Use the least disruptive relevant Windows diagnostic or recovery option first.

### Mobile devices (3.2)
Troubleshoot application launch/close/crash/update/install failures, slow response, OS update failures, battery-life issues, random reboots, Bluetooth/Wi-Fi/NFC connectivity, and screens that do not autorotate. Start with the relevant setting, storage, connectivity, account, and compatibility checks before escalating.

### Mobile device security (3.3)
Red flags: **high data usage**, high resource use, sluggishness, unexpected app behavior, **leaked personal files/data**, fake security alerts, signs of root/jailbreak. Response: scan, review app permissions, remove suspect apps, update, restore if needed.

### PC security issues (3.4)
Symptoms: pop-ups, **browser redirection**, security alerts / **rogue antivirus (scareware)**, invalid **certificate warnings**, hijacked email, renamed/encrypted/altered/missing files, OS updates failing. Response: follow the **malware removal process**.

---

## 4.0 Operational Procedures (21%)

### Documentation & support systems (4.1)
**Ticketing systems** (log/track/resolve issues), **asset management** (asset tags, database, procurement/warranty), SOPs, **network topology diagrams**, knowledge base articles, **acceptable use policy (AUP)**, regulatory/compliance docs.

### Change management (4.2)
Documented business process → **request form** → purpose & **scope** → **risk analysis** → **sandbox testing** → **approval** (change board) → implement → **end-user acceptance** → **rollback/back-out plan** if it fails.

### Backup & recovery (4.3)
Types: **full**, **incremental** (since last backup of any type — small backups, slower multi-step restore), **differential** (since last full — larger, faster restore), **synthetic full**. **3-2-1 rule:** 3 copies, 2 media, 1 off-site. **Test/verify** backups; **GFS** rotation; on-site vs off-site.

### Safety (4.4)
**ESD**: wrist straps + mats, self-grounding — but **NEVER wear a strap on a power supply or CRT monitor** (lethal voltage). Proper lifting (bend knees, ≤ weight limit), equipment grounding, electrical/fire safety (Class C extinguisher for electrical), compliance/**SDS**.

### Environmental controls (4.5)
**SDS/MSDS** for handling & disposal of batteries, toner, CRTs, chemicals. Control temperature/humidity/ventilation; protect against **surges, brownouts, blackouts** with a **surge suppressor** (spikes only) or **UPS** (battery backup for safe shutdown).

### Privacy, licensing & policies (4.6)
- **Incident response:** first responder (identify, secure, report), **chain of custody**, documentation, data/device preservation.
- **Licensing:** valid vs expired, personal vs enterprise, **open-source vs commercial**, EULA, DRM.
- **Regulated data:** credit-card payment information, personal government-issued information, **PII**, healthcare data, and records governed by retention requirements.

### Communication & professionalism (4.7)
Professional appearance & language, **active listening** (don't interrupt), set/meet expectations, deal calmly with **difficult customers** (don't argue/be defensive), maintain **confidentiality**, avoid distractions, follow up.

### Scripting (4.8)
Extensions: `.bat` (batch), `.ps1` (PowerShell), `.vbs` (VBScript), `.sh` (shell), `.py` (Python), `.js` (JavaScript). Use cases: automation, restart machines, remap drives, app installs, backups, info gathering. **Risks:** unintended system/browser changes, crashes, malware, mishandled variables — test first.

### Remote access (4.9)
**RDP**, **VPN**, **VNC**, **SSH**, **RMM**, **SPICE**, **WinRM**, screen-sharing, videoconferencing, file-transfer, and desktop-management tools. Consider security (encryption, authentication, least privilege) for each.

### Artificial intelligence (4.10) — *new in 1202*
Understand AI **application integration**; policies for appropriate use and plagiarism; limitations involving **bias, hallucinations, and accuracy**; and private-versus-public concerns for data security, data sources, and privacy.

---

*Aligned to the official CompTIA A+ Core 2 (220-1202) V15 Exam Objectives, document version 4.0 (reviewed July 2026). This overview paraphrases objectives for study—confirm exact wording against the current official objectives PDF.*
