// === INTERAKSI HALAMAN ===

// Tombol sapa
const tombolSapa = document.getElementById('tombolSapa');
const pesan = document.getElementById('pesan');

if (tombolSapa && pesan) {
    tombolSapa.addEventListener('click', () => {
        pesan.textContent = 'Halo, makasih sudah mengklik aku! 😊';
        pesan.style.color = '#2c3e50';
    });
}

function kirimPesan() {
    const nama = document.getElementById('nama').value.trim();
    const email = document.getElementById('email').value.trim();
    const pesan = document.getElementById('pesanKamu').value.trim();

    if (!nama || !email || !pesan) {
        alert('Nama, email, dan pesan wajib diisi.');
        return;
    }

    const teks = `Halo! Saya ${nama} (${email}). ${pesan}`;
    const url = `https://wa.me/628973218005?text=${encodeURIComponent(teks)}`;

    window.location.href = url;
}
