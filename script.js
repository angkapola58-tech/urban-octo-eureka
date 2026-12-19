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
