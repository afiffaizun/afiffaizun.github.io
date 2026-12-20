---
title: "Catatan praktikum: DHCP relay dan snooping di PNETLab"
pubDate: 2026-10-09
topic: Jaringan
summary: Hal-hal yang sering terlewat saat menguji distribusi IP lintas subnet dan pembatasan trafik di MikroTik.
isDummy: true
---

Saat memisahkan jaringan klien dan server DHCP ke segmen berbeda di PNETLab, paket broadcast `DHCPDISCOVER` tidak akan melewati router tanpa DHCP relay.

## Urutan pemeriksaan saat klien gagal mendapat IP

1. Pastikan rute balik dari server DHCP ke subnet klien sudah ada di tabel routing.
2. Cek antarmuka mana yang mengarah ke klien pada konfigurasi `ip dhcp-relay`.
3. Pantau paket menggunakan torch atau packet sniffer sebelum mengubah aturan firewall.

Dengan alur pengecekan yang urut, proses debugging di topologi simulasi jauh lebih cepat daripada menebak-nebak konfigurasi.
