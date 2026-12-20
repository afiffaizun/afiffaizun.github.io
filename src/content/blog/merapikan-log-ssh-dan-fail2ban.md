---
title: Merapikan pemantauan login SSH di server lab
pubDate: 2026-09-22
topic: Keamanan
summary: Kebiasaan kecil untuk membatasi percobaan login berulang dan membaca log autentikasi Linux dengan lebih cepat.
isDummy: true
---

Server uji yang terhubung ke internet hampir pasti langsung menerima percobaan login SSH otomatis dalam hitungan menit.

## Langkah dasar yang selalu dipasang

- Nonaktifkan login password dan gunakan SSH key saja.
- Pindahkan atau batasi akses port melalui VPN/mesh seperti Tailscale bila memungkinkan.
- Pantau `journalctl -u ssh` untuk melihat pola IP yang berulang.

Langkah sederhana ini mengurangi kebisingan log secara drastis sebelum diteruskan ke sistem SIEM seperti Wazuh.
