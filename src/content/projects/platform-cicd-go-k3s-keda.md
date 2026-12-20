---
title: Platform CI/CD Go dengan Autoscaling
category: devops
categoryLabel: DevOps
featured: true
order: 2
year: "2026"
summary: Pipeline Jenkins yang membangun image Docker aplikasi Go, memindai kerentanan dengan Trivy, lalu menjalankannya di K3s dengan autoscaling KEDA.
stack:
  - Jenkins
  - Docker
  - Trivy
  - K3s
  - KEDA
  - Tailscale Funnel
role: DevOps & infrastruktur pipeline
status: Proyek lab
isDummy: false
repoUrl: https://github.com/afiffaizun
diagramSteps:
  - Git Commit
  - Jenkins Build & Docker
  - Trivy Scan
  - K3s + KEDA Scale
---

## Tujuan sistem

Membangun alur rilis aplikasi Go yang otomatis dari tahap commit hingga deployment ke klaster Kubernetes ringan (K3s), dengan gerbang pemindaian keamanan container sebelum image dijalankan serta penskalaan pod berbasis beban.

## Tahapan pipeline

1. **Build & Containerize**: Jenkins menarik perubahan dari repositori, mengompilasi binary Go, dan membungkusnya ke image Docker multi-stage.
2. **Pemindaian keamanan**: Trivy memeriksa image terhadap kerentanan paket OS dan dependensi sebelum tahap push/deploy.
3. **Deployment & Autoscaling**: Manifest diterapkan ke K3s, sementara KEDA mengatur jumlah replika pod sesuai metrik beban yang ditentukan.
4. **Akses terowongan aman**: Tailscale Funnel dipakai untuk mengekspos layanan uji secara terkontrol tanpa membuka port publik langsung di router.

## Contoh konfigurasi ScaledObject KEDA

```yaml
apiVersion: keda.sh/v1alpha1
kind: ScaledObject
metadata:
  name: go-app-scaler
spec:
  scaleTargetRef:
    name: go-app-deployment
  minReplicaCount: 1
  maxReplicaCount: 5
  triggers:
    - type: cpu
      metadata:
        type: Utilization
        value: "70"
```

## Catatan pembelajaran

- Multi-stage build pada Docker memangkas ukuran image aplikasi Go secara signifikan dan mempercepat waktu pemindaian Trivy.
- Menjaga batas minimum replika tetap `1` (bukan `0`) lebih praktis untuk layanan HTTP yang membutuhkan respons cepat tanpa cold start.
