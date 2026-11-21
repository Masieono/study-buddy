# Cheat Sheet — Windows Commands & Editions (Objectives 1.3, 1.5)

---

## Windows editions — what's in / out

| Feature | Home | Pro | Pro for Workstations | Enterprise |
|---|:--:|:--:|:--:|:--:|
| Join a **domain** | ❌ | ✅ | ✅ | ✅ |
| **BitLocker** drive encryption | ❌ | ✅ | ✅ | ✅ |
| **RDP host** (receive incoming) | ❌* | ✅ | ✅ | ✅ |
| **Group Policy Editor** (`gpedit.msc`) | ❌ | ✅ | ✅ | ✅ |
| Higher RAM / CPU limits | — | — | ✅ | ✅ |
| Volume licensing / AppLocker / advanced mgmt | — | — | — | ✅ |

\*Home can *initiate* an outgoing RDP connection but cannot *host* one.

**Exam trigger phrases:** "join the domain," "encrypt the drive," "allow remote connections TO this PC," "edit local group policy" → the answer is **Pro or higher**, never Home.

**Windows 11 install requirements:** UEFI + **Secure Boot**, **TPM 2.0**, 64-bit CPU, 4 GB RAM, 64 GB storage.

---

## Command line — the ones that show up

### File & directory
| Command | Purpose |
|---|---|
| `cd` / `cd..` | Change directory / up one level |
| `dir` | List directory contents |
| `md` / `mkdir`, `rd` / `rmdir` | Make / remove directory |
| `copy`, `xcopy`, `robocopy` | Copy files (robocopy = robust, mirrors trees) |
| `del`, `move`, `ren` | Delete / move / rename |
| `format`, `diskpart` | Format volume / manage partitions (CLI) |

### System maintenance & repair
| Command | Purpose |
|---|---|
| `sfc /scannow` | Scan & repair protected **system files** |
| `chkdsk /f /r` | Fix disk errors (`/f`), recover bad sectors (`/r`) |
| `winver` | Show Windows version |
| `shutdown /r /t 0` | Restart now |
| `sfc` vs `chkdsk` | **sfc = OS files**, **chkdsk = disk/file-system** |

### Group Policy & processes
| Command | Purpose |
|---|---|
| `gpupdate /force` | Reapply Group Policy immediately |
| `gpresult /r` | Report the resultant set of policy |
| `sfc`, `regedit`, `msconfig`, `mmc` | Repair / registry / startup config / snap-in console |

### Networking
| Command | Purpose |
|---|---|
| `ipconfig /all` | Full IP configuration |
| `ipconfig /release` + `/renew` | Drop & request a DHCP lease |
| `ipconfig /flushdns` | Clear the DNS resolver cache |
| `ping` | Test reachability / latency |
| `tracert` | Trace the route hop-by-hop |
| `nslookup` | Query DNS records |
| `netstat -a` / `-n` / `-o` | Connections & listening ports (`-o` shows PID) |
| `net use` | Map / list network drives |

> **Elevated prompt:** many repair commands (`sfc`, `chkdsk /f` on the system drive) require **Run as administrator**.

---

## Key IP fact
- **169.254.x.x = APIPA** → the client could **not reach a DHCP server**. Troubleshoot DHCP/connectivity, not DNS.
- **127.0.0.1** = loopback (test the local TCP/IP stack).

---

## Fast self-test
1. Which command repairs corrupt OS files? → `sfc /scannow`
2. Fix disk errors + recover bad sectors? → `chkdsk /f /r`
3. Apply new Group Policy without reboot? → `gpupdate /force`
4. Clear cached DNS entries? → `ipconfig /flushdns`
5. Cheapest edition that can join a domain? → **Pro**
