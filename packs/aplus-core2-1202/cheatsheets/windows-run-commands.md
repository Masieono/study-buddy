# Cheat Sheet — Windows Run Commands & Utilities (Objectives 1.4, 1.5, 1.6)

The **Run box** (`Win + R`) or Start search launches these. Memorize the command → tool → purpose. Drill them live in the study hub's **⚙️ Utilities** tab.

> Rule of thumb: **`.cpl` = Control Panel applet** · **`.msc` = MMC snap-in** · bare name = a standalone tool. Add `.exe` optional.

---

## Control Panel applets (`.cpl`) — Objective 1.6

| Command | Opens | Use it for |
|---|---|---|
| `appwiz.cpl` | Programs and Features | Uninstall/change programs; **turn Windows features on/off** |
| `sysdm.cpl` | System Properties | Rename PC, **join domain**, **Remote/RDP**, System Protection, performance |
| `ncpa.cpl` | Network Connections | Adapters; **set a static IP** (TCP/IPv4) |
| `firewall.cpl` | Windows Defender Firewall | Turn on/off, allow an app |
| `inetcpl.cpl` | Internet Options | Security zones, trusted sites, clear data, **proxy** (LAN settings) |
| `powercfg.cpl` | Power Options | Power plans, sleep/hibernate, power button |
| `desk.cpl` | Display | Resolution, scaling, multi-monitor |
| `mmsys.cpl` | Sound | Playback/recording devices |
| `timedate.cpl` | Date and Time | Clock/time zone (**Kerberos depends on this!**) |
| `intl.cpl` | Region | Formats/language |
| `main.cpl` | Mouse | Buttons/pointer |
| `wscui.cpl` | Security and Maintenance | Action Center status |
| `control` | Control Panel | Open the classic panel |

## MMC snap-ins (`.msc`) — Objective 1.4

| Command | Opens | Use it for |
|---|---|---|
| `devmgmt.msc` | Device Manager | **Drivers/hardware** — update, roll back, disable |
| `diskmgmt.msc` | Disk Management | **Partitions/volumes**, format, extend/shrink, drive letters |
| `services.msc` | Services | Start/stop services + **startup type** |
| `compmgmt.msc` | Computer Management | All-in-one (Event Viewer, Disk Mgmt, Services, Users) |
| `lusrmgr.msc` | Local Users and Groups | Local accounts/groups — **not on Home edition** |
| `gpedit.msc` | Local Group Policy Editor | Local policy — **Pro+ only** |
| `secpol.msc` | Local Security Policy | Password/lockout/audit policy — **Pro+** |
| `eventvwr.msc` | Event Viewer | **Logs** (system/app/security) for troubleshooting |
| `taskschd.msc` | Task Scheduler | Run tasks/scripts on triggers |
| `perfmon.msc` | Performance Monitor | Performance counters |
| `certmgr.msc` | Certificate Manager | User certificates |
| `wf.msc` | Firewall w/ Advanced Security | Inbound/outbound rules |

## Standalone system utilities — Objective 1.4

| Command | Opens | Use it for |
|---|---|---|
| `msconfig` | System Configuration | Boot options, **Safe Boot**, services |
| `msinfo32` | System Information | Exportable hardware/OS **inventory** |
| `regedit` | Registry Editor | Edit the registry (carefully) |
| `taskmgr` | Task Manager | Processes, **Startup tab**, performance |
| `resmon` | Resource Monitor | Per-process CPU/disk/net/memory detail |
| `mstsc` | Remote Desktop Connection | **RDP client** to another PC |
| `dxdiag` | DirectX Diagnostic | Graphics/sound diagnostics |
| `cleanmgr` | Disk Cleanup | Free disk space |
| `dfrgui` | Optimize/Defragment Drives | Defrag HDD / TRIM SSD |
| `netplwiz` | Advanced User Accounts | Users; auto sign-in toggle |
| `mmc` | Empty MMC console | Add your own snap-ins |
| `winver` | About Windows | Version/build |

## Command-line tools — Objective 1.5

| Command | Purpose |
|---|---|
| `sfc /scannow` | Repair protected **system files** |
| `chkdsk /f /r` | Fix disk errors (`/f`), recover bad sectors (`/r`) |
| `gpupdate /force` · `gpresult /r` | Apply GPO now · report applied GPO |
| `ipconfig /all` `/release` `/renew` `/flushdns` | IP config · DHCP lease · clear DNS |
| `diskpart` | CLI partition management |
| `netstat -a` | Active connections & listening ports |

---

## Highest-yield recognition pairs
- Join domain / enable RDP / restore point → **sysdm.cpl**
- Uninstall program / manage an optional Windows feature → **appwiz.cpl**
- Set a static IP → **ncpa.cpl** → adapter → **TCP/IPv4**
- Manage local users (Pro) → **lusrmgr.msc** (missing on Home)
- Manage partitions (GUI) → **diskmgmt.msc**
- Start/stop a service → **services.msc**
- Read error logs → **eventvwr.msc**
- Repair OS files → **sfc /scannow**

## Self-test (cover the right column)
`appwiz.cpl` → ? · `sysdm.cpl` → ? · `ncpa.cpl` → ? · `lusrmgr.msc` → ? · `diskmgmt.msc` → ? · `services.msc` → ? · `eventvwr.msc` → ? · `msconfig` → ? · `resmon` → ? · `mstsc` → ?
