document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Particles (Floating aesthetic dots)
    particlesJS('particles-js', {
        particles: {
            number: { value: 50, density: { enable: true, value_area: 800 } },
            color: { value: "#ff4b72" },
            shape: {
                type: "circle",
                stroke: { width: 0, color: "#000000" },
                polygon: { nb_sides: 5 }
            },
            opacity: { value: 0.5, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false } },
            size: { value: 6, random: true, anim: { enable: true, speed: 2, size_min: 0.1, sync: false } },
            line_linked: { enable: false },
            move: {
                enable: true,
                speed: 1.5,
                direction: "top",
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false,
                attract: { enable: false, rotateX: 600, rotateY: 1200 }
            }
        },
        interactivity: {
            detect_on: "canvas",
            events: {
                onhover: { enable: true, mode: "bubble" },
                onclick: { enable: true, mode: "repulse" },
                resize: true
            },
            modes: {
                bubble: { distance: 200, size: 10, duration: 2, opacity: 1, speed: 3 },
                repulse: { distance: 200, duration: 0.4 }
            }
        },
        retina_detect: true
    });

    // 2. Scroll Animation Setup
    const startBtn = document.getElementById('start-btn');
    startBtn.addEventListener('click', () => {
        document.getElementById('counter-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Intersection Observer for fade-in elements
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // 3. Counter (Time together)
    // Asumsi 10 bulan yang lalu dari waktu hari ini. (Kamu bisa menggantinya secara manual ke tanggal spesifik)
    const today = new Date();
    const startDate = new Date(today.getFullYear(), today.getMonth() - 10, today.getDate());

    function updateCounter() {
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / 1000 / 60) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        document.getElementById('days').innerText = days.toString().padStart(2, '0');
        document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
        document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
    }

    setInterval(updateCounter, 1000);
    updateCounter();

    // 4. Carousel Setup
    const carouselData = [
        { month: "Bulan 1", text: "Dimana semuanya bermula, senyum pertama yang bikin jatuh hati.", img: "BULAN 1.jpeg" },
        { month: "Bulan 3", text: "Mulai terbiasa, mulai nyaman, dan mulai nggak bisa jauh.", img: "BULAN 3.jpeg" },
        { month: "Bulan 6", text: "Setengah tahun! Banyak hal yang udah dilewatin sama-sama.", img: "BULAN 6.jpeg" },
        { month: "Bulan 10", text: "Hari ini. Masih dengan rasa sayang yang makin besar tiap harinya.", img: "BULAN 10.jpeg" }
    ];

    const carouselContainer = document.querySelector('.carousel');
    carouselData.forEach(item => {
        const card = document.createElement('div');
        card.classList.add('carousel-card');
        card.innerHTML = `
            <img src="${item.img}" alt="${item.month}">
            <h3>${item.month}</h3>
            <p>${item.text}</p>
        `;
        carouselContainer.appendChild(card);
    });

    let currentIndex = 0;
    const cards = document.querySelectorAll('.carousel-card');
    const totalCards = cards.length;

    document.querySelector('.next-btn').addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCarousel();
    });

    document.querySelector('.prev-btn').addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateCarousel();
    });

    function updateCarousel() {
        cards.forEach(card => {
            card.style.transform = `translateX(-${currentIndex * 100}%)`;
        });
    }

    // 5. Letter Interaction
    const envelope = document.getElementById('envelope');
    const heartBtn = document.getElementById('open-letter');

    heartBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        envelope.classList.toggle('open');
    });
    
    // Allow clicking outside the heart to also close it
    envelope.addEventListener('click', () => {
        if(envelope.classList.contains('open')) {
            envelope.classList.remove('open');
        }
    });
});
