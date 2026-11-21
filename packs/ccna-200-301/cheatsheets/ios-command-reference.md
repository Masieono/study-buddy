# CCNA IOS Command Reference

Commands are shown without prompts. Interface names are examples; substitute your own.

## Navigation and basic setup

| Goal | Command |
|---|---|
| Enter privileged EXEC | `enable` |
| Enter global config | `configure terminal` |
| Set hostname | `hostname R1` |
| Set domain name | `ip domain-name example.local` |
| Save configuration | `copy running-config startup-config` |
| Show saved config | `show startup-config` |
| Show active config | `show running-config` |
| Set enable secret | `enable secret <password>` |
| Create local user | `username admin secret <password>` |
| Encrypt cleartext passwords | `service password-encryption` |

## Interfaces

| Goal | Command |
|---|---|
| Enter interface | `interface GigabitEthernet0/1` |
| Enable interface | `no shutdown` |
| Assign IPv4 address | `ip address 10.0.0.1 255.255.255.0` |
| DHCP client | `ip address dhcp` |
| Description | `description Uplink to core` |
| Show summary | `show ip interface brief` |
| Show detail | `show interfaces GigabitEthernet0/1` |

## Switching and VLANs

| Goal | Command |
|---|---|
| Create VLAN | `vlan 10` then `name USERS` |
| Access port | `switchport mode access` |
| Assign access VLAN | `switchport access vlan 10` |
| Voice VLAN | `switchport voice vlan 20` |
| Trunk | `switchport mode trunk` |
| Native VLAN | `switchport trunk native vlan 99` |
| Allowed VLANs | `switchport trunk allowed vlan 10,20,30` |
| LACP member | `channel-group 1 mode active` |
| PortFast | `spanning-tree portfast` |
| BPDU Guard | `spanning-tree bpduguard enable` |
| Root primary | `spanning-tree vlan 10 root primary` |
| Verify VLANs | `show vlan brief` |
| Verify trunks | `show interfaces trunk` |
| Verify EtherChannel | `show etherchannel summary` |
| Verify STP | `show spanning-tree` |
| Verify MAC table | `show mac address-table` |

## Routing and OSPF

| Goal | Command |
|---|---|
| Static route | `ip route 192.168.2.0 255.255.255.0 10.1.1.2` |
| Default route | `ip route 0.0.0.0 0.0.0.0 203.0.113.1` |
| Floating static | `ip route 10.2.0.0 255.255.0.0 10.1.1.2 200` |
| IPv6 default | `ipv6 route ::/0 2001:db8::1` |
| OSPF process | `router ospf 1` |
| Router ID | `router-id 1.1.1.1` |
| OSPF network | `network 10.1.1.0 0.0.0.255 area 0` |
| Passive interface | `passive-interface GigabitEthernet0/1` |
| Show routing table | `show ip route` |
| Show OSPF neighbors | `show ip ospf neighbor` |
| Show OSPF interfaces | `show ip ospf interface` |

## Services

| Goal | Command |
|---|---|
| NAT inside | `ip nat inside` |
| NAT outside | `ip nat outside` |
| PAT overload | `ip nat inside source list 1 interface GigabitEthernet0/0 overload` |
| Show NAT | `show ip nat translations` |
| NTP server | `ntp server 192.0.2.1` |
| Show NTP | `show ntp status` |
| DHCP relay | `ip helper-address 10.0.0.10` |
| Syslog host | `logging host 192.0.2.50` |
| Trap level | `logging trap 4` |
| QoS DSCP marking | `set dscp ef` (policy-map context) |
| SSH keys | `crypto key generate rsa modulus 2048` |
| VTY SSH only | `transport input ssh` |
| Show SSH | `show ip ssh` |
| TFTP backup | `copy running-config tftp:` |

## Security

| Goal | Command |
|---|---|
| Standard ACL | `access-list 10 permit 10.1.1.0 0.0.0.255` |
| Named extended ACL | `ip access-list extended WEB-ONLY` |
| Permit HTTPS | `permit tcp 10.1.1.0 0.0.0.255 host 192.0.2.10 eq 443` |
| Apply ACL | `ip access-group WEB-ONLY in` |
| Restrict VTY | `access-class 10 in` |
| Port security | `switchport port-security` |
| Sticky MAC | `switchport port-security mac-address sticky` |
| Violation mode | `switchport port-security violation restrict` |
| DHCP snooping | `ip dhcp snooping` / `ip dhcp snooping vlan 10` |
| Trusted port | `ip dhcp snooping trust` |
| Dynamic ARP Inspection | `ip arp inspection vlan 10` |
| AAA | `aaa new-model` |
| RADIUS server | `radius-server host 192.0.2.20 key <key>` |
| TACACS+ server | `tacacs-server host 192.0.2.30 key <key>` |

## Verification and troubleshooting

| Goal | Command |
|---|---|
| Interface status | `show ip interface brief` |
| CDP neighbors | `show cdp neighbors detail` |
| LLDP neighbors | `show lldp neighbors` |
| Logs | `show logging` |
| ARP table | `show arp` |
| Active connections | `show tcp brief` |
| Running processes | `show processes cpu` |
| Configuration register | `show version` |

## Exam tip

Know why a command is used, not just its spelling. A question may ask for the verification
command that proves a feature is working, or for the command that fixes the specific symptom
shown in an exhibit.
