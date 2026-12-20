---
title: Autoscaling aplikasi Go di K3s dengan KEDA
pubDate: 2026-11-18
topic: DevOps
summary: Catatan membangun pipeline dari commit Jenkins sampai pod K3s yang menyesuaikan beban secara otomatis.
isDummy: true
---

Menjalankan klaster Kubernetes ringan seperti K3s di mesin lab cukup membantu untuk memahami alur deployment tanpa beban resource yang berat.

## Mengapa memakai Trivy sebelum deploy

Memindai image di dalam pipeline Jenkins memastikan kerentanan kritis tertahan sebelum masuk ke klaster.

```groovy
stage('Security Scan') {
  steps {
    sh 'trivy image --exit-code 1 --severity CRITICAL my-go-app:latest'
  }
}
```

## Menyesuaikan ambang KEDA

Jika `minReplicaCount` disetel ke `1` dan batas utilisasi CPU cukup longgar saat uji coba, KEDA tetap stabil tanpa memicu naik-turun pod terlalu agresif.
