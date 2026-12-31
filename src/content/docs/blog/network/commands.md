---
title: 확인 명령어와 RTT
sidebar:
  order: 4
---

4가지 질문 순서대로 연결되었는지 확인하는 명령어

## Link

| 확인할 것 | Linux | Mac | Windows |
|---|---|---|---|
| 연결 상태, MAC 주소, IP 주소 | `ip addr` | `ifconfig` | `ipconfig /all` |
| ARP 캐시 | `ip neigh` | `arp -a` | `arp -a` |

## Routing

| 확인할 것 | Linux | Mac | Windows |
|---|---|---|---|
| 라우팅 테이블 | `ip route` | `netstat -rn` | `route print` |
| 특정 IP로 가는 경로 | `ip route get <IP>` | `route -n get <IP>` | `Find-NetRoute -RemoteIPAddress <IP>` |
| 목적지까지 도달하는지 | `ping <IP>` | `ping <IP>` | `ping <IP>` |
| 거쳐 가는 라우터 | `traceroute <IP>` | `traceroute <IP>` | `tracert <IP>` |

- `Find-NetRoute`는 PowerShell에서 사용한다.
- ping을 막아놓은 서버도 있어서, 응답이 없다고 꼭 연결이 안 된 것은 아니다.

## Port & TCP/UDP

| 확인할 것 | Linux | Mac | Windows |
|---|---|---|---|
| 내 컴퓨터에서 사용 중인 포트 | `ss -tulnp` | `lsof -i :<포트>` | `netstat -ano` |
| 상대방의 TCP 포트가 열려 있는지 | `nc -zv <IP> <포트>` | `nc -zv <IP> <포트>` | `Test-NetConnection <IP> -Port <포트>` |

- `Test-NetConnection`은 PowerShell에서 사용한다.

## Application

| 확인할 것 | Linux | Mac | Windows |
|---|---|---|---|
| 도메인의 IP 주소 | `nslookup <도메인>` | `nslookup <도메인>` | `nslookup <도메인>` |
| HTTP 응답 | `curl -I <URL>` | `curl -I <URL>` | `curl.exe -I <URL>` |

## RTT

- **RTT(Round Trip Time)**: 요청을 보내고 응답이 돌아올 때까지 걸리는 네트워크 왕복 시간
  - 서버가 요청을 처리하는 시간은 포함하지 않는다.
  - ping을 보내면 나오는 ms 시간이 RTT이다.
