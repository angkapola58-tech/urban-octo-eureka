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

// Tombol kirim pesan
const formKontak = document.getElementById('formKontak');
const statusPesan = document.getElementById('statusPesan');

if (formKontak && statusPesan) {
    formKontak.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!formKontak.checkValidity()) {
            formKontak.reportValidity();
            return;
        }

        const nama = document.getElementById('nama').value.trim();
        statusPesan.textContent = `Terima kasih, ${nama}! Pesan Anda sudah diterima.`;
        statusPesan.style.color = '#24733a';
        formKontak.reset();
    });
}
