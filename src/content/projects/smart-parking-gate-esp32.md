---
title: Smart Parking Gate
category: iot
categoryLabel: IoT
featured: false
order: 3
year: "2025"
summary: Palang parkir otomatis berbasis ESP32 dengan pembaca kartu RFID, sensor jarak ultrasonik, dan dashboard web pemantauan.
stack:
  - ESP32
  - RFID RC522
  - HC-SR04
  - Servo SG90
role: Perangkat keras & integrasi web
status: Proyek kuliah
isDummy: false
repoUrl: https://github.com/afiffaizun
---

## Ringkasan

Sistem palang parkir otomatis menggunakan mikrokontroler ESP32 yang memvalidasi UID kartu RFID melalui modul RC522 sebelum menggerakkan motor servo SG90.

Sensor ultrasonik HC-SR04 memastikan kendaraan sudah benar-benar melewati area palang sebelum palang kembali menutup, sekaligus mengirim status slot ke dashboard web sederhana.
