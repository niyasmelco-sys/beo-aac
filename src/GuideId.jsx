import { counting } from './count.js'

export default function GuideId() {
  return <><section className="panel prose"><h2>Cara membantu anak memakai Beo</h2>
    <h3>Beri contoh, jangan menguji</h3><p>Sentuh kata-katanya sendiri sambil bicara: “<b>pergi</b> ke luar”, “gelembung <b>lagi</b>”. Anak belajar bahasa ini dengan melihat orang di sekitarnya memakainya.</p>
    <h3>Tunggu</h3><p>Setelah bertanya atau menunjukkan sesuatu, hitung pelan sampai sepuluh. Banyak anak perlu waktu selama itu untuk menyiapkan jawaban.</p>
    <h3>Setiap sentuhan ada artinya</h3><p>Tanggapi seolah-olah disengaja. Menjelajah dan mengulang adalah bagian dari belajar bicara dengan gambar.</p>
    <h3>Selalu dekat dan mudah dijangkau</h3><p>Ini suara anak. Jangan pernah mengambilnya sebagai hukuman. Pastikan baterainya terisi dan perangkatnya selalu dekat.</p>
    <h3>Jangan menahan kata</h3><p>Mulailah dengan 12 atau 24 kata bila layar terasa ramai, tetapi anak tidak perlu lulus ujian untuk melihat lebih banyak kata. Bicara dengan gambar tidak menghambat perkembangan bicara.</p>
    <h3>Bunyi bicara</h3><p>Gambar mulut dibuat sederhana dan suara perangkat tidak selalu tepat. Rekam contoh suara sendiri di halaman Kata, bagian Bunyi bicara. Terapis wicara bisa menentukan bunyi mana yang perlu dilatih.</p>
    <h3>Tetap di dalam aplikasi</h3><p>Di iPhone dan iPad pakai Akses Terpandu (Guided Access). Di Android pakai Sematkan aplikasi (App pinning). Keduanya ada di pengaturan perangkat.</p>
    <p>Beo membantu komunikasi dan latihan. Aplikasi ini tidak mendiagnosis atau mengobati kondisi apa pun dan tidak menggantikan terapis. Beo tidak bisa memanggil bantuan dalam keadaan darurat.</p></section>
    <section className="panel prose"><h2>Privasi</h2>
      <p>{counting ? 'Beo tidak mengumpulkan data pribadi.' : 'Beo tidak mengumpulkan data apa pun.'} Tidak ada akun, iklan, pelacak, atau pembelian, dan aplikasi tidak mengirim kata, foto, rekaman, atau kemajuan anak kepada siapa pun.</p>
      {counting && <p>Versi web ini menghitung tanpa nama bahwa aplikasi dibuka (paling banyak sekali sehari), bahasanya, dan bahwa aplikasi dipasang. Layanan penghitungnya, GoatCounter, juga melihat negara dan jenis perangkat. Layanan ini tidak memakai cookie. Penghitungan bisa dimatikan di Pengaturan, Penghitungan anonim.</p>}
      <p>Semua yang dimasukkan anak atau orang dewasa tersimpan di perangkat ini. Data hanya keluar bila orang dewasa menyimpan cadangan atau lembar data dan memilih tempatnya. “Hapus semua data” di halaman Anak menghapus semuanya.</p>
      <p>Kamera hanya dipakai untuk menambahkan foto pada kata. Mikrofon hanya dipakai selama tombol rekam menyala; rekaman latihan di Belajar tidak pernah disimpan.</p>
      <p>Suara berasal dari mesin suara di perangkat atau browser. Beberapa suara, terutama di browser web, bekerja secara daring dan mengirim kata ke penyedia suara itu. Pilih suara yang tersimpan di perangkat untuk menghindarinya.</p></section>
    <section className="panel prose"><h2>Ucapan terima kasih</h2><p>Simbol gambar: Fluent Emoji, © Microsoft Corporation, lisensi MIT. Huruf: Lexend, SIL Open Font Licence. Gambar kata tempat dan burung Beo dibuat khusus untuk aplikasi ini.</p></section></>
}
