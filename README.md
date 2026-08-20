# Pulse — Dashboard Monitoring

Project React (Vite) untuk latihan Custom Hooks — Project 3: Dashboard Monitoring.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Struktur

```
src/
  hooks/
    useToggle.js       — state boolean, dipakai untuk mode gelap/terang
    useWindowSize.js   — lebar/tinggi layar, dipakai untuk layout responsif
    useAutoScroll.js   — useLayoutEffect untuk auto-scroll panel log
  data/
    servers.js         — generator data dummy & simulasi update live
  components/
    Header.jsx
    KpiGrid.jsx
    MetricChart.jsx
    ServerList.jsx
    LogPanel.jsx
  styles/
    index.css
  App.jsx
  main.jsx
```

## Fitur

- **useToggle** — tombol matahari/bulan di header untuk ganti tema.
- **useWindowSize** — grid berubah jadi satu kolom di layar sempit (< 860px).
- **useDeferredValue** — dipakai langsung di `App.jsx` pada input pencarian,
  supaya mengetik tetap responsif walau grafik & daftar server ikut difilter.
- **useAutoScroll (useLayoutEffect)** — panel log otomatis scroll ke bawah
  saat entri baru masuk, tapi berhenti kalau kamu sedang scroll ke atas
  membaca log lama.
- Data server & metrik disimulasikan (update tiap 2.5 detik) supaya terasa
  seperti dashboard live, tanpa perlu API sungguhan.
