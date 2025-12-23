window.addEventListener('load', () => {
    // Attendre 6 secondes (durée du loader)
    setTimeout(() => {
        const loader = document.getElementById('loader');
        const port = document.getElementById('portfolio-content');
        
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            port.style.display = 'block';
            setTimeout(() => { 
                port.style.opacity = '1'; 
                cycleLanguages(); // Démarre l'animation des mots
            }, 50);
        }, 1000);
    }, 6000);
});

function cycleLanguages() {
    const langs = document.querySelectorAll('.lang-text');
    let current = 0;
    setInterval(() => {
        langs[current].classList.remove('active');
        langs[current].classList.add('exit');
        const prev = current;
        setTimeout(() => langs[prev].classList.remove('exit'), 600);
        current = (current + 1) % langs.length;
        langs[current].classList.add('active');
    }, 3000);
}

function toggleSection(id) {
    const sections = document.querySelectorAll('.content');
    sections.forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });
    const target = document.getElementById(id);
    if (target) {
        target.style.display = 'block';
        setTimeout(() => {
            target.classList.add('active');
            window.scrollTo({ top: target.offsetTop - 120, behavior: 'smooth' });
        }, 50);
    }
}

function openLightbox(src) { 
    document.getElementById('enlargedImg').src = src; 
    document.getElementById('imageLightbox').classList.add('active'); 
}
function closeLightbox() { 
    document.getElementById('imageLightbox').classList.remove('active'); 
}