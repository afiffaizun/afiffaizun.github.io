---
title: Menangkap serangan web dengan aturan Wazuh
pubDate: 2026-12-10
topic: Keamanan
summary: Dari log Apache yang berantakan sampai alert yang bisa ditindaklanjuti tanpa tenggelam dalam false positive.
isDummy: true
---

Log akses web server mencatat semua hal: bot pemindai, gambar ikon yang hilang, sampai percobaan eksploitasi sungguhan. Tantangannya bukan mengumpulkan log, melainkan memisahkan kebisingan dari sinyal yang perlu ditindaklanjuti.

## Memulai dari pola dasar

Sebelum menulis aturan baru di `local_rules.xml`, langkah paling aman adalah memeriksa log mentah memakai `wazuh-logtest`. Dari sana terlihat field mana yang sudah diparsing oleh decoder bawaan dan mana yang perlu penyesuaian.

```xml
<rule id="100110" level="8">
  <if_sid>31100</if_sid>
  <url>/wp-login.php|/xmlrpc.php</url>
  <description>Akses ke endpoint autentikasi umum terdeteksi.</description>
</rule>
```

## Kapan mengaktifkan blokir otomatis

Active Response sebaiknya tidak langsung dipasang pada level peringatan rendah. Pastikan daftar IP tepercaya sudah masuk pengecualian agar sesi kerja sendiri tidak ikut terputus saat menguji.
