/**
 * 1. FUNGSI TOGGLE DETAIL (Pengalaman Kerja)
 * Membuka dan menutup detail tugas pada job-card.
 */
function toggleDetails(id) {
    const details = document.getElementById(id);
    const toggleLink = details.previousElementSibling;

    if (details.classList.contains('hidden')) {
        details.classList.remove('hidden');
        details.classList.add('visible');
        toggleLink.textContent = 'Sembunyikan Detail';
    } else {
        details.classList.remove('visible');
        details.classList.add('hidden');
        toggleLink.textContent = 'Lihat Detail';
    }
}

/**
 * 2. FUNGSI HAMBURGER MENU (Responsif)
 * Mengontrol tampilan menu di perangkat mobile (seperti di menit 01:55 video)
 */
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');

    hamburgerBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        // Mengganti ikon dari bars menjadi close/cross
        const icon = hamburgerBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Tutup menu saat link diklik (khusus mobile)
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                hamburgerBtn.querySelector('i').classList.remove('fa-times');
                hamburgerBtn.querySelector('i').classList.add('fa-bars');
            }
        });
    });
});