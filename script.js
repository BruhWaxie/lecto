const cursor = document.getElementById('cursor')
const scrollText = document.querySelector('.scroll-text')
const mainFrame = document.querySelector('main')
const mainForeground = document.querySelector('.foreground')

let prevX = 0
let stopTimeout

let lastSpawnTime = 0

document.addEventListener('mousemove', (e) => {
    cursor.style.opacity = '1'
    let x = e.clientX
    let y = e.clientY 
    
    cursor.style.left = x + 'px' 
    cursor.style.top = y + 'px' 

    let speedX = x - prevX 

    let angle = speedX * 1.5 
    if (angle > 60) angle = 60 
    if (angle < -60) angle = -60 

    cursor.style.transform = `rotate(${angle}deg)` 

    prevX = x 

    clearTimeout(stopTimeout) 
    stopTimeout = setTimeout(() => { 
        cursor.style.transform = 'rotate(0deg)' 
    }, 50) 
    
    const currentTime = Date.now()
    
    if (window.scrollY <= 0 && (currentTime - lastSpawnTime > 50)) { 
        lastSpawnTime = currentTime
        
        const scrollingImage = document.createElement('img') 
        let imageNumber = Math.floor(Math.random()* (20 - 1) + 1) 
        scrollingImage.setAttribute('src', `./src/img/main/img${imageNumber}.png`) 
        scrollingImage.setAttribute('alt', '') 
        
        scrollingImage.style.top = (y - 116) + 'px' 
        scrollingImage.style.left = (x - 116) + 'px' 
        scrollingImage.classList.add('cursor-img') 

        document.querySelector('main').appendChild(scrollingImage) 
        
        requestAnimationFrame(() => {
            scrollingImage.classList.add('glide')
        })

        setTimeout(() => {
            if (scrollingImage.parentNode) {
                scrollingImage.classList.add('fade-out')
                setTimeout(() => scrollingImage.remove(), 300) 
            }
        }, 2000)
    }
})

window.addEventListener('scroll', () => {
    if (window.scrollY > 1) {
        document.querySelectorAll('.cursor-img').forEach(img => {
            img.classList.add('fade-out');
            
            setTimeout(() => {
                if (img.parentNode) {
                    img.remove();
                }
            }, 300);
        });
        scrollText.classList.add('scrolled');
        
        // ВАЖЛИВО: Вимикаємо CSS-анімацію, щойно починається скрол,
        // щоб дозволити JavaScript перехопити керування властивістю transform
        mainFrame.style.animation = 'none'; 
        
    } else {
        scrollText.classList.remove('scrolled');
    }

    // Тут ми використовуємо вже виправлену формулу без Math.floor
    if (window.scrollY <= 1000) {
        const newScale = ((1000 - window.scrollY) / 1000).toFixed(3);
        mainFrame.style.transform = `scale(${newScale})`;
        mainFrame.style.opacity = '1'
    } else {
        mainFrame.style.opacity = '0'
    }

    if (window.scrollY <=500) {
        const radius = 15 - (15 * window.scrollY / 500);
        const inset = 15 * window.scrollY / 500
        const opacity = window.scrollY / 500
        mainFrame.style.clipPath = `inset(0% ${inset}% 0% ${inset}% round ${radius}px)`;
        mainForeground.style.opacity = opacity
    }
});

document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0'
})

document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1'
})