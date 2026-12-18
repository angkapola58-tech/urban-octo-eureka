// === INTERAKSI HALAMAN ===

// Tombol sapa
const tombolSapa = document.getElementById('tombolSapa');
const pesan = document.getElementById('pesan');

tombolSapa.onclick = () => {
    pesan.innerHTML = "<em>Halo, makasih sudah mengklik aku! 😊</em>";
};

// Tombol kirim pesan
const tombolKirim = document.getElementById('kirimPesan');
const statusPesan = document.getElementById('statusPesan');

tombolKirim.onclick = () => {
    const nama = document.getElementById('nama').value;
    if (nama) {
        statusPesan.innerHTML = "<span style='color:green;'>✅ Terima kasih, " + nama + "! Pesan Anda sudah terkirim.</span>";
    } else {
        statusPesan.innerHTML = "<span style='color:red;'>⚠️ Silakan isi nama Anda dulu.</span>";
    }
};
