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
        const email = document.getElementById('email').value.trim();
        const pesanKamu = document.getElementById('pesanKamu').value.trim();
        const teks = `Halo! Saya ${nama} (${email}). ${pesanKamu}`;
        const whatsappUrl = `https://wa.me/628973218005?text=${encodeURIComponent(teks)}`;

        window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        statusPesan.textContent = 'Pesan WhatsApp siap dikirim. Silakan lanjutkan di WhatsApp.';
        statusPesan.style.color = '#24733a';
        formKontak.reset();
    });
}
