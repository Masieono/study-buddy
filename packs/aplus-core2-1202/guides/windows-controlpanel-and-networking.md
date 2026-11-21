# Deep Dive — Windows Control Panel & Windows Networking

Covers your flagged weak spots: the **Windows Control Panel applets** (Objective 1.6) and **Windows client networking configuration** (Objective 1.7).

> **Exam-depth note:** These are heavy on *"which utility do I open to do X?"* recognition. The exam still references classic **Control Panel applets** even though Windows 11 pushes the **Settings** app — know both, and know the applet name that matches each task.

---

## Part 1 — Control Panel applets (1.6)

Windows has two config surfaces: the modern **Settings** app and the classic **Control Panel**. Some tasks still live only (or more fully) in Control Panel. Here's the map of "task → applet."

| Applet | Opens with | Use it to… |
|---|---|---|
| **Internet Options** | `inetcpl.cpl` | Set home page, security zones, trusted/restricted sites, proxy (Connections → LAN settings), clear browsing data, certificates |
| **Devices and Printers** | — | Add/manage printers & external devices, set default printer, troubleshoot |
| **Programs and Features** | `appwiz.cpl` | Uninstall/change programs, **Turn Windows features on or off** (for approved optional components) |
| **Network and Sharing Center** | — | View active networks, change adapter settings, set network profile, advanced sharing |
| **System** | `sysdm.cpl` | Computer name, **domain/workgroup** join, **System Protection** (restore points), performance/virtual memory, **Remote settings** (RDP) |
| **Windows Defender Firewall** | `firewall.cpl` | Turn firewall on/off, allow an app, inbound/outbound rules (Advanced Security) |
| **User Accounts** | `netplwiz` (advanced) | Manage accounts, UAC settings, change account type |
| **Device Manager** | `devmgmt.msc` | View/update/roll back/disable **hardware drivers**, spot problem devices |
| **Power Options** | `powercfg.cpl` | Power plans, sleep/hibernate, what the power button does, fast startup |
| **Sound / Mail / Region** | `mmsys.cpl` etc. | Audio devices; Outlook mail profiles; date/time/number formats |
| **File Explorer Options** | — | Show hidden files, show file extensions, single vs double-click |
| **Indexing Options** | — | Manage search index locations |
| **Administrative Tools / Windows Tools** | — | Shortcuts to Event Viewer, Services, Task Scheduler, Computer Management, etc. |
| **Ease of Access** | — | Accessibility (Narrator, Magnifier, high contrast) |
| **Credential Manager** | — | Stored Windows/web credentials |
| **BitLocker Drive Encryption** | — | Enable/manage drive encryption (Pro+) |

**Highest-value recognition pairs:**
- "Join this PC to a domain / rename the computer / enable Remote Desktop / create a restore point" → **System** (`sysdm.cpl`).
- "Uninstall a program / enable a Windows feature through the optional-features dialog" → **Programs and Features**.
- "Configure a proxy server" → **Internet Options** → Connections → LAN settings (or Settings → Network → Proxy).
- "Update or roll back a device driver" → **Device Manager**.
- "Allow an app through the firewall" → **Windows Defender Firewall**.

`control` opens Control Panel; append `.cpl` names above to jump straight to an applet.

---

## Part 2 — Windows networking configuration (1.7)

### Workgroup vs Domain
| | **Workgroup** | **Domain** |
|---|---|---|
| Model | Peer-to-peer | Client/server (centralized) |
| Accounts | **Local** on each PC | Central in **Active Directory** |
| Scale | Small (home/SOHO) | Business/enterprise |
| Management | Per-machine | Central via **Group Policy** |
| Edition needed | Any | **Pro or higher** to join |


### IP addressing
- **DHCP (dynamic)** — automatic IP from a server. Default for clients.
- **Static** — manually set IP, subnet mask, gateway, DNS. Used for servers, printers, network gear.
- **APIPA 169.254.x.x** — self-assigned when **DHCP is unreachable** → indicates a DHCP/connectivity problem, *not* a working network.
- **Alternate configuration** — a fallback static IP if DHCP fails (set on the adapter's IPv4 properties).
- Loopback **127.0.0.1** tests the local TCP/IP stack.

### Configuring an adapter
Network and Sharing Center → **Change adapter settings** → right-click adapter → **Properties** → **Internet Protocol Version 4 (TCP/IPv4)** → set DHCP or static. This is where you assign IP/mask/gateway/DNS.

### Network locations (profiles)
- **Public** — most restrictive; discovery off (untrusted networks like coffee shops).
- **Private** — trusted home/work; network discovery & sharing allowed.
- **Domain** — applied automatically when joined to and reachable by a domain.

### Shares & drives
- **Mapped network drive** — assign a drive letter to a share (`net use Z: \\server\share`, or File Explorer → Map network drive). Can reconnect at sign-in.
- **Administrative (hidden) shares** — end with **`$`**: `C$`, `ADMIN$`, `IPC$`. Hidden from browsing; used by admins.
- **Printer sharing**, **file sharing**, share vs NTFS permissions (most restrictive wins over the network — see the security guide).
- **UNC path** format: `\\server\share`.

### Connection types & extras
- **VPN** — encrypted tunnel into a private network over the internet (Settings → Network → VPN).
- **Proxy** — intermediary for web traffic (Internet Options / Settings → Proxy).
- **Wired / Wi-Fi / WWAN (cellular)** connections.
- **Metered connection** — limits background data/updates on capped links.
- **Windows Defender Firewall** — enable/disable, per-profile (public/private/domain), inbound/outbound rules.

> **Scenario giveaways:** `169.254.x.x` → DHCP not reachable. "Can't join the domain" → wrong edition (need Pro+) or DNS/connectivity to the DC. "Map a shared folder to a drive letter" → `net use` / Map network drive. "Share ending in `$`" → hidden administrative share. "Restrict background data on a cellular hotspot" → set the connection **metered**.

---

## Rapid self-test
1. Applet to join a domain or enable Remote Desktop? → **System** (`sysdm.cpl`).
2. Applet to uninstall software or manage an optional Windows feature? → **Programs and Features** (`appwiz.cpl`).
3. Where do you set a static IP? → Adapter → Properties → **TCP/IPv4**.
4. `169.254.10.5` means? → APIPA; DHCP unreachable.
5. What's `C$`? → A hidden administrative share.
6. Most restrictive network profile? → **Public**.
7. Command to map a drive? → `net use Z: \\server\share`.
