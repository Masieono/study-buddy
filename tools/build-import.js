#!/usr/bin/env node
/* ==========================================================================
   build-import.js — turn parsed practice-test chapters into engine-ready
   IMPORT JSON, an import log, notes, and source checksums (import track).

   Usage:  node tools/build-import.js
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const PQ = path.join(ROOT, 'packs/networkplus-n10-009/Helper Docs/Practice-Questions');
const SRCDIR = path.join(ROOT, 'packs/networkplus-n10-009/Helper Docs/Sources');
const SRCNAME = 'CompTIA Network+ Practice Tests (Exam N10-009).md';
const SRC = path.join(SRCDIR, SRCNAME);

const CHAPTER_DOMAIN = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 0, 7: 0 }; // 0 = mixed practice test

// objective -> keyword tokens (space-separated, matched case-insensitively)
const KW = {
  "1.1": "osi layer physical data-link network-layer transport-layer session presentation application-layer encapsulation de-encapsulation pdu",
  "1.2": "router switch hub firewall ids ips intrusion load-balancer proxy nas san access-point controller cdn content-delivery qos quality-of-service ttl appliance",
  "1.3": "cloud iaas paas saas vpc virtual-private-cloud security-group multitenancy elasticity direct-connect expressroute deployment-model",
  "1.4": "port tcp udp icmp gre ipsec unicast multicast anycast broadcast ftp ssh telnet smtp dns dhcp tftp http https ntp snmp ldap smb rdp sip syslog",
  "1.5": "fiber fibre single-mode multimode copper utp stp cat5 cat6 cat7 cat8 coaxial plenum transceiver sfp qsfp connector rj45 rj11 bnc dac twinax cabling cable media",
  "1.6": "topology mesh star hub-and-spoke point-to-point three-tier collapsed-core spine leaf bus ring east-west north-south architecture datacenter",
  "1.7": "ipv4 subnet subnet-mask cidr vlsm private rfc1918 apipa loopback class-a class-b class-c broadcast-address network-address host-address",
  "1.8": "sdn sd-wan nfv vxlan dci zero-trust sase sse iac infrastructure-as-code ipv6 dual-stack tunneling nat64 automation software-defined",
  "2.1": "routing static-route dynamic-route ospf bgp eigrp rip administrative-distance metric route-selection nat pat fhrp hsrp vrrp glbp virtual-ip subinterface",
  "2.2": "switching vlan trunk 802.1q native-vlan voice-vlan svi spanning-tree stp rstp link-aggregation lacp etherchannel duplex mtu jumbo-frame",
  "2.3": "wireless wifi wi-fi wlan 802.11 ssid bssid essid channel frequency wpa wpa2 wpa3 psk enterprise eap radius antenna band-steering guest-network captive-portal ad-hoc",
  "2.4": "installation idf mdf rack patch-panel ups pdu power cooling airflow temperature humidity environmental",
  "3.1": "documentation diagram ipam sla service-level wireless-survey heat-map lifecycle life-cycle eol end-of-life eos end-of-support change-management configuration-management baseline decommission",
  "3.2": "monitoring snmp mib oid trap flow-data netflow sflow ipfix packet-capture log-aggregation syslog siem api port-mirroring span network-discovery",
  "3.3": "disaster-recovery rpo rto mttr mtbf cold-site warm-site hot-site active-active active-passive failover tabletop",
  "3.4": "dhcp dns ntp ptp nts slaac dhcpv6 a-record aaaa mx-record cname ptr scope reservation lease relay address-pool",
  "3.5": "vpn ssh gui api console out-of-band in-band management telnet remote-access",
  "4.1": "confidentiality integrity availability cia encryption pki certificate iam authentication authorization mfa multifactor sso radius ldap saml tacacs least-privilege rbac geofencing honeypot honeynet threat vulnerability exploit risk pci gdpr segmentation iot scada ics byod",
  "4.2": "attack dos ddos denial-of-service vlan-hopping mac-flooding arp-poisoning arp-spoofing dns-poisoning dns-spoofing rogue evil-twin on-path man-in-the-middle mitm social-engineering phishing dumpster shoulder-surfing tailgating malware",
  "4.3": "hardening nac port-security 802.1x mac-filtering key-management acl url-filtering content-filtering zone screened-subnet dmz",
  "5.1": "troubleshooting methodology identify-the-problem theory-of-probable-cause test-the-theory plan-of-action verify-functionality document-findings",
  "5.2": "cable-issue attenuation crosstalk interference termination tx/rx transposed crc interface-counter port-status error-disabled administratively-down poe power-budget transceiver signal-strength",
  "5.3": "routing-table default-route address-pool gateway subnet-mask stp loop dhcp dns",
  "5.4": "performance congestion latency jitter packet-loss wireless-interference bandwidth throughput",
  "5.5": "ping tracert traceroute ipconfig ifconfig nslookup dig netstat arp pathping mtr tcpdump nmap curl iperf protocol-analyzer cable-tester toner loopback wifi-analyzer command-line utility"
};
const DOMAIN_OBJS = { 1: ["1.1","1.2","1.3","1.4","1.5","1.6","1.7","1.8"], 2: ["2.1","2.2","2.3","2.4"],
  3: ["3.1","3.2","3.3","3.4","3.5"], 4: ["4.1","4.2","4.3"], 5: ["5.1","5.2","5.3","5.4","5.5"] };
const ALL_OBJS = Object.keys(KW);

function norm(s) { return (s || '').toLowerCase().replace(/[^a-z0-9. /-]/g, ' '); }
function scoreObj(text, obj) {
  const t = norm(text); let s = 0;
  for (const k of KW[obj].split(' ')) {
    if (!k) continue;
    const needle = k.replace(/-/g, ' ');
    if (t.includes(needle)) s += 2; else if (t.includes(k)) s += 1;
  }
  return s;
}
function inferKind(q) {
  if (/order|step|immediately before|immediately after|procedure|process/i.test(q)) return 'procedure';
  if (/command|\.msc|\.cpl|run |output|log |address of|path format/i.test(q)) return 'command';
  if (/reports?|warning|message|alert|log|output|symptom|shows?/i.test(q)) return 'interpretation';
  if (/^(A |An |After |Before |During |On |Windows |A user|A technician|A company|A workstation|A phone|A PC)/i.test(q)) return 'scenario';
  return 'recall';
}
function inferDifficulty(q) {
  const kind = inferKind(q);
  if (/BEST|FIRST|NEXT|MOST likely|most useful|correlate|immediately/i.test(q)) return 'exam';
  if (kind === 'scenario' || kind === 'interpretation' || kind === 'procedure') return 'exam';
  return 'foundation';
}
function classify(text, allowed) {
  let best = allowed[0], bestScore = -1;
  allowed.forEach((o) => { const s = scoreObj(text, o); if (s > bestScore) { bestScore = s; best = o; } });
  return { obj: best, score: bestScore };
}
const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

const chapters = [1, 2, 3, 4, 5, 6, 7];
const log = { generatedAt: new Date().toISOString(), source: SRCNAME, sourceSha256: sha256(fs.readFileSync(SRC)), chapters: [] };
let totalIn = 0, totalOut = 0, lowConf = 0;

chapters.forEach((n) => {
  const parsed = JSON.parse(fs.readFileSync(path.join(PQ, `chapter${n}_PARSED.json`), 'utf8'));
  const dom = CHAPTER_DOMAIN[n];
  const allowed = dom ? DOMAIN_OBJS[dom] : ALL_OBJS;
  const records = [];
  parsed.questions.forEach((q) => {
    totalIn++;
    if (q.issue) return;                       // skip malformed items
    const c = classify(q.q + ' ' + q.choices.join(' '), allowed);
    if (c.score <= 0) lowConf++;
    records.push({
      obj: c.obj,
      difficulty: inferDifficulty(q.q),
      kind: inferKind(q.q),
      q: q.q,
      c: q.choices,
      a: q.indices.length === 1 ? q.indices[0] : q.indices,
      e: q.expl || '',
      source: { file: SRCNAME, chapter: n, question: q.num },
      review: { status: 'pending_content_review', objConfidence: c.score, flags: [] }
    });
  });
  totalOut += records.length;
  fs.writeFileSync(path.join(PQ, `chapter${n}_IMPORT.json`),
    JSON.stringify({ chapter: n, domain: dom || 'mixed', title: parsed.title, source: SRCNAME, questionCount: records.length, questions: records }, null, 2));
  const clean = parsed.questions.map((q) => {
    const lines = [`${q.num}. ${q.q}`];
    q.choices.forEach((c, i) => lines.push(`    ${String.fromCharCode(65 + i)}. ${c}`));
    lines.push(`   Answer: ${q.letters.join(', ') || '(none)'}${q.issue ? '   [ISSUE: ' + q.issue + ']' : ''}`);
    if (q.expl) lines.push(`   Explanation: ${q.expl}`);
    return lines.join('\n');
  }).join('\n\n');
  fs.writeFileSync(path.join(PQ, `chapter${n}_CLEAN.txt`), `QUESTIONS:\n\n${clean}\n`);
  log.chapters.push({ chapter: n, domain: dom || 'mixed', parsed: parsed.questions.length, imported: records.length, file: `chapter${n}_IMPORT.json` });
});

fs.writeFileSync(path.join(PQ, 'IMPORT-LOG.json'), JSON.stringify(log, null, 2));

const files = {};
[SRCNAME, ...chapters.map((n) => `chapter${n}_PARSED.json`), ...chapters.map((n) => `chapter${n}_IMPORT.json`)]
  .forEach((f) => { const p = f === SRCNAME ? path.join(SRCDIR, f) : path.join(PQ, f); if (fs.existsSync(p)) files[f] = sha256(fs.readFileSync(p)); });
fs.mkdirSync(path.join(PQ, 'sources'), { recursive: true });
fs.writeFileSync(path.join(PQ, 'sources', 'preparation-checksums.json'),
  JSON.stringify({ algorithm: 'SHA-256', pathsRelativeTo: path.relative(ROOT, PQ), files }, null, 2));

console.log('imported ' + totalOut + ' of ' + totalIn + ' parsed questions (' + lowConf + ' low-confidence obj)');
log.chapters.forEach((c) => console.log('  ch' + c.chapter + ' (' + c.domain + '): ' + c.imported + '/' + c.parsed));

