---
title: Deteksi Serangan Web dengan Wazuh
category: keamanan
categoryLabel: Keamanan
featured: true
order: 1
year: "2026"
summary: Aturan deteksi serangan web dari log server, integrasi VirusTotal untuk memeriksa file mencurigakan, dan Active Response untuk memblokir brute force.
stack:
  - Wazuh
  - VirusTotal
  - Active Response
  - Apache/Nginx Log
role: Perancang aturan & integrasi SIEM
status: Proyek lab
isDummy: false
repoUrl: https://github.com/afiffaizun
diagramSteps:
  - Log Web Server
  - Wazuh Decoder & Rules
  - VirusTotal Check
  - Active Response Block
---

## Latar belakang

Server web yang terekspos ke publik langsung menerima pemindaian otomatis, percobaan brute force login, hingga unggahan file berbahaya. Mengandalkan pembacaan log secara manual tidak cukup cepat untuk merespons pola serangan berulang.

## Arsitektur & alur deteksi

1. **Pengumpulan log**: Wazuh agent membaca log akses dan error dari web server secara langsung.
2. **Aturan deteksi khusus**: Decoder dan custom rules menyaring pola request mencurigakan (seperti SQL injection dasar, path traversal, dan lonjakan status 401/404 dari IP yang sama).
3. **Pemeriksaan file**: Integrasi FIM (File Integrity Monitoring) dengan API VirusTotal memverifikasi hash file baru atau yang berubah di direktori web.
4. **Respons otomatis**: Ketika ambang batas brute force terlampaui, modul Active Response menambahkan aturan blokir sementara pada firewall host.

## Contoh aturan deteksi

```xml
<group name="web,local,">
  <rule id="100105" level="10" frequency="8" timeframe="60">
    <if_matched_sid>31101</if_matched_sid>
    <same_source_ip />
    <description>Kemungkinan brute force atau pemindaian path berulang pada web server.</description>
  </rule>
</group>
```

## Catatan pembelajaran

- Menyetel `frequency` dan `timeframe` terlalu rendah memicu false positive dari aset statis yang hilang (`404`).
- Memisahkan daftar putih IP internal sebelum mengaktifkan Active Response mencegah terblokirnya akses admin saat pengujian.
