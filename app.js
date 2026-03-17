// Elementlarni tanlab olamiz
const mobileMenuButton = document.getElementById('mobileMenuButton');
const mobileMenu = document.getElementById('mobileMenu');
const menuIconPath = document.getElementById('menuIconPath');

// Tugma bosilganda ishlaydigan funksiya
mobileMenuButton.addEventListener('click', () => {
    // Menyu ko'rinishini o'zgartiramiz (hidden klassini olib tashlaymiz yoki qo'shamiz)
    mobileMenu.classList.toggle('hidden');
    
    // Tugma ichidagi ikonkani o'zgartirish (3 ta chiziqdan 'X' ga)
    const isHidden = mobileMenu.classList.contains('hidden');
    
    if (isHidden) {
        // 3 ta chiziqcha (Burger) holati
        menuIconPath.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
    } else {
        // 'X' (Yopish) holati
        menuIconPath.setAttribute('d', 'M6 18L18 6M6 6l12 12');
    }
});

// Menyu ichidagi havolalar bosilganda menyu avtomatik yopilishi uchun
const menuLinks = mobileMenu.querySelectorAll('a');
menuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIconPath.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
    });
});


