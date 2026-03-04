// --- БЛОК СЛАЙДЕРА (выполняется только если элементы есть на странице) ---
const img = document.getElementById('mainImg');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');

if (img && nextBtn && prevBtn) {
    const slides = [
        { img: "https://cameralabs.org/media/lab16/post/12-16/04/37_tain_velikih_kartin_29.jpg", title: "With dalnye rodstvenniky" },
        { img: "https://kulturologia.ru/files/u18172/181721464.jpg", title: "Night Watch" },
        { img: "https://losko.ru/wp-content/uploads/2019/11/ebd7ff7f9d8ddb7b9a8502168187.jpg", title: "The Persistence of Memory" }
    ];

    let currentIndex = 0;
    const title = document.getElementById('mainTitle');
    const dots = document.querySelectorAll('.dot');

    function updateSlide(index) {
        currentIndex = index;
        img.src = slides[currentIndex].img;
        if (title) title.innerText = slides[currentIndex].title;
        dots.forEach(dot => dot.classList.remove('active'));
        if (dots[currentIndex]) dots[currentIndex].classList.add('active');
    }

    nextBtn.onclick = () => {
        let next = (currentIndex + 1) % slides.length;
        updateSlide(next);
    };

    prevBtn.onclick = () => {
        let prev = (currentIndex - 1 + slides.length) % slides.length;
        updateSlide(prev);
    };

    dots.forEach((dot, idx) => {
        dot.onclick = () => updateSlide(idx);
    });
}

// --- БЛОК МЕНЮ (работает на всех страницах) ---
const menuBtn = document.getElementById('menuBtn');
const sideMenu = document.getElementById('sideMenu');

if (menuBtn && sideMenu) {
    menuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        sideMenu.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
        if (!sideMenu.contains(e.target) && sideMenu.classList.contains('active')) {
            sideMenu.classList.remove('active');
        }
    });
}