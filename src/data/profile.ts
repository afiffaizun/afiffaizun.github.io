export const profile = {
  name: 'Muhammad Afif Faizun',
  roleLine: 'Mahasiswa Informatika yang membangun dan mengamankan infrastruktur.',
  lead: 'Saya membangun sistem, mengamankannya, lalu belajar dari log yang dihasilkannya.',
  bio: [
    'Saya mahasiswa S1 Informatika di UIN Sunan Kalijaga Yogyakarta. Minat utama saya berada di sekitar DevSecOps, Security Operations Center (SOC), dan Site Reliability Engineering: mulai dari menyusun pipeline CI/CD sampai membaca alert di Wazuh.',
    'Di luar kuliah dan lab infrastruktur, saya menjadi relawan konten visual di komunitas Python Jogja, tempat saya mengerjakan desain grafis di Figma.',
  ],
  facts: [
    { label: 'Kampus', value: 'UIN Sunan Kalijaga' },
    { label: 'Fokus', value: 'DevSecOps, SOC, SRE' },
    { label: 'Komunitas', value: 'Python Jogja (Figma)' },
    { label: 'Status', value: 'Terbuka untuk magang' }, // GANTI: sesuaikan ketersediaan
  ],
  educationAndExperience: [
    {
      period: 'Sep 2024 – sekarang',
      title: 'S1 Informatika, UIN Sunan Kalijaga',
      detail:
        'Praktikum jaringan komputer menggunakan PNETLab: perancangan jaringan kampus, konfigurasi DHCP relay, serta Simple Queue dengan monitoring SNMP di MikroTik.',
    },
    {
      period: 'Jun 2025 – sekarang',
      title: 'Relawan Konten Visual, Python Jogja',
      detail: 'Merancang materi visual publikasi komunitas menggunakan Figma.',
    },
  ],
  toolGroups: [
    {
      group: 'SOC & Keamanan',
      items: ['Wazuh SIEM', 'VirusTotal API', 'Active Response', 'Trivy', 'SNMP Monitoring'],
    },
    {
      group: 'DevSecOps & Infrastruktur',
      items: ['Jenkins', 'Docker', 'K3s', 'KEDA Autoscaling', 'Tailscale Funnel'],
    },
  ],
  contact: {
    email: 'afif@contoh.id', // GANTI: email asli Anda
    github: 'https://github.com/afiffaizun',
    linkedin: 'https://linkedin.com/in/afiffaizun', // GANTI: profil LinkedIn asli jika ada
    location: 'Yogyakarta, Indonesia',
    availabilityNote:
      'Terbuka untuk kesempatan magang, kolaborasi proyek infrastruktur/keamanan, atau diskusi teknis.',
  },
} as const;
