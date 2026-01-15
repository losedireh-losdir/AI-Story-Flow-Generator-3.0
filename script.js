// ========================================
// DOM ELEMENTS
// ========================================

const navLinks = document.querySelectorAll('.nav-links a');
const contactForm = document.querySelector('.contact-form');

// ========================================
// SMOOTH SCROLL NAVIGATION
// ========================================

/**
 * Smooth scroll ke section yang dituju
 */
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// CONTACT FORM HANDLING
// ========================================

/**
 * Handle submit form kontak
 */
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const inputs = contactForm.querySelectorAll('input, textarea');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
            }
        });
        
        if (isValid) {
            alert('Terima kasih! Pesan Anda telah terkirim.');
            contactForm.reset();
        } else {
            alert('Mohon lengkapi semua field.');
        }
    });
}

// ========================================
// INITIALIZATION
// ========================================

/**
 * Inisialisasi aplikasi saat DOM ready
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('Proyek Web initialized successfully!');
});

// ========================================
// NOTES
// ========================================
/*
File JavaScript ini berisi:
- Smooth scroll navigation
- Form handling
- Template untuk fitur tambahan

Tips pengembangan:
1. Tambahkan fungsi baru di bagian yang sesuai
2. Gunakan event listeners untuk interaktivitas
3. Pertimbangkan untuk menambah local storage untuk persistensi data
*/
