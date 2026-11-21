# Deep Dive — Identity, Authentication & Endpoint Security

Covers your flagged weak spots: **EDR/MDR/XDR**, **Kerberos**, **SAML / IdP / SP / SSO**, **logical security**, **roaming profiles**, and **workstation security best practices**. Objectives **2.1, 2.2, 2.4, 2.7**.

> **Exam-depth note:** A+ tests these mostly at the *"what is it, and when would you use it"* level — recognize the term, its purpose, and the scenario. It does **not** ask you to configure a SAML assertion or decode a Kerberos ticket (that's Security+). Learn the definitions, the roles, and the giveaway scenarios below.

---

## 1. Single Sign-On and Federated Identity (2.1)

### SSO — Single Sign-On
Authenticate **once**, then access **many** applications/resources without logging in again. Benefits: fewer passwords (less reuse/fatigue), central control, faster access. Risk: if the one credential is compromised, everything it unlocks is exposed → **pair SSO with MFA**.

### The three roles in federated login
Federation lets you use **one identity across separate organizations/domains** (e.g., "Log in with your company account" to a third-party SaaS app).

| Role | Full name | What it does | Example |
|---|---|---|---|
| **User / Principal** | — | The person trying to access a resource | An employee |
| **SP** | **Service Provider** | The app/resource the user wants; it **trusts** the IdP and consumes its assertion | Salesforce, Zoom, a web app |
| **IdP** | **Identity Provider** | **Authenticates** the user and issues a signed assertion vouching for them | Okta, Microsoft Entra ID (Azure AD), Google |

**The flow (conceptually):** User → tries to reach the **SP** → SP redirects them to the **IdP** → IdP authenticates the user (password + MFA) → IdP sends a signed **assertion** back → SP trusts it and grants access. The SP never sees the password.

### SAML — Security Assertion Markup Language
- **XML-based** standard for exchanging authentication/authorization data between an **IdP and an SP**.
- The "assertion" is the signed XML statement: *"I (the IdP) verified this user; here's who they are."*
- Classic use: **web-based SSO** in enterprises.
- Related terms you may see: **OAuth** (authorization/delegated access — "let this app read my calendar"), **OpenID Connect** (authentication layer on top of OAuth, common for consumer "Sign in with Google").

> **Scenario giveaways:** "log in with your corporate credentials to a third-party website" / "exchange authentication between two organizations" → **SAML / federation**. "one login for all internal apps" → **SSO**.

---

## 2. Kerberos (2.2 — Active Directory authentication)

Kerberos is the **default network authentication protocol in Active Directory** (Windows domains). It uses **tickets** and **symmetric-key cryptography** so passwords are never sent across the network.

**Key parts:**
- **KDC — Key Distribution Center** (runs on the domain controller), with two services:
  - **AS — Authentication Service** — verifies the user at logon and issues a…
  - **TGT — Ticket Granting Ticket**
  - **TGS — Ticket Granting Service** — exchanges the TGT for **service tickets** to specific resources.

**Simplified flow:** Log on → AS verifies you → you get a **TGT** → when you want a resource, you present the TGT to the **TGS** → you get a **service ticket** → you present that to the resource.

**Two facts A+ loves:**
1. **Kerberos is time-sensitive.** Tickets carry timestamps. If a client's clock differs from the domain controller by more than the tolerance (default **5 minutes**), authentication **fails**. → *"user can't log into the domain after the CMOS battery died / clock is wrong"* = a Kerberos time-skew problem.
2. **Port 88** (TCP/UDP).

---

## 3. Endpoint security: EDR vs MDR vs XDR (2.4)

These are current detection-and-response approaches named in objective 2.4.

| Term | Full name | Focus |
|---|---|---|
| **EDR** | Endpoint Detection and Response | Endpoint behavioral monitoring, telemetry, alerting, isolation, investigation, and response |
| **MDR** | Managed Detection and Response | A third-party service operates detection and response for the organization |
| **XDR** | Extended Detection and Response | Correlates signals across endpoints, networks, email, cloud, and other security domains |

**How to keep them straight:** EDR centers on the endpoint; MDR means an outside provider manages the capability; XDR extends correlation beyond the endpoint. Traditional antivirus and anti-malware remain separate tools named in the same objective.

> **Scenario giveaways:** behavioral monitoring and host isolation → **EDR**; outsourced 24/7 monitoring and response → **MDR**; cross-domain correlation → **XDR**.

---

## 4. Logical security controls (2.1)

Non-physical controls that protect systems and data:

- **Principle of least privilege** — grant only the access needed for the role, nothing more. Limits blast radius.
- **Access Control Lists (ACLs)** — define who (user/group) can do what (read/write/execute) on a resource.
- **MFA — Multi-Factor Authentication** — combine factors: *something you know* (password/PIN), *something you have* (phone, token, smart card), *something you are* (biometric). Also *somewhere you are* / *something you do*.
  - **Soft token** = authenticator app / one-time code (TOTP). **Hard token** = physical device (key fob, YubiKey, smart card).
- **Email / SMS codes**, **authenticator apps**, **smart cards**.
- **Group Policy (GPO)** — centrally enforce security settings across the domain.
- **MDM** — Mobile Device Management for policy on phones/tablets.
- **Login scripts**, restricted login times, account lockout policies.

---

## 5. User profiles & roaming profiles (2.1 / AD)

A **user profile** holds a user's desktop, settings, and personal files. Types:

| Profile type | Stored where | Behavior | Use case |
|---|---|---|---|
| **Local** | On the individual PC | Settings stay on that one machine | Single-PC users |
| **Roaming** | On a **network server** | Downloaded at logon, synced back at logoff — **follows the user to any domain PC** | Users who hop between machines |
| **Mandatory** | On a server, **read-only** (`ntuser.man`) | Loads fresh each time; user changes are **discarded** at logoff | Kiosks, locked-down shared PCs |

**Related tools:**
- **Folder Redirection** — points profile folders (Documents, Desktop) to a **network share** so data lives centrally (backed up, available anywhere) instead of bloating the roaming profile.
- **Home folder** — a per-user network location for personal files.

> **Scenario giveaways:** "user's settings/files follow them to whatever computer they log into" → **roaming profile**. "shared classroom PCs where nothing users change should persist" → **mandatory profile**. "keep the Documents folder on the server automatically" → **folder redirection**.

---

## 6. Workstation security best practices (2.7)

A checklist CompTIA expects you to apply:

**Account & password management**
- Change **default admin** account name/password; disable the **Guest** account.
- Enforce **password policy**: complexity, minimum length, **expiration**, history/reuse limits, and **account lockout** after failed attempts.
- **Least privilege** — standard users for daily work, admin only when needed.
- Restrict **login times**; require **screensaver/timeout lock** and screen locks.
- Set **BIOS/UEFI passwords** to protect firmware/boot settings.

**System hardening**
- **Data-at-rest encryption** (BitLocker/EFS).
- **Disable AutoRun/AutoPlay** (blocks auto-execution from removable media).
- Keep **patches/updates** current (OS + apps + firmware).
- Remove unused software/services; use host firewall + endpoint protection.

**People**
- **End-user education** — the highest-leverage control against phishing/social engineering.
- Enforce **acceptable use policy (AUP)**.

---

## Rapid self-test
1. IdP vs SP? → IdP authenticates & issues the assertion; SP is the app that trusts it.
2. What breaks Kerberos when a clock is wrong? → Time skew > ~5 min invalidates tickets.
3. EDR vs MDR vs XDR? → Endpoint detection/response / managed service / cross-domain correlation.
4. Profile that follows a user to any domain PC? → Roaming profile.
5. Profile whose changes are discarded at logoff? → Mandatory profile.
6. One login across separate organizations to a SaaS app? → SAML federation (SSO).
