/* =====================================================================
   DAFTAR KATALOG (info singkat untuk halaman utama).
   Detail lengkap, link download, dan screenshot ada di file masing-masing
   di folder games/. Untuk menambah game:
   1. Salin games/purarger-collector.html jadi games/NAMA-BARU.html lalu isi
   2. Salin satu blok { ... } di bawah dan samakan "slug" dengan nama file
   - platforms : "android" dan/atau "web"
   - cover     : mis. "covers/nama-game.jpg" (kosong = kotak huruf)
   - date      : format "TAHUN-BULAN"
   ===================================================================== */
const GAMES = [
  {
    slug: "purarger-collector",
    title: "Purarger Collector",
    creator: "bun_tired & thiori",
    desc: "Puzzle menumpuk burger yang santai dari Ludum Dare 58. Sudah ditambah kontrol sentuh untuk Android.",
    engine: "Godot 4",
    date: "2026-05",
    size: "41.5 MB",
    platforms: ["android", "web"],
    cover: ""
  }
];
