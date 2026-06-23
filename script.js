// ============================================
// SCRIPT.JS - FILE JAVASCRIPT LENGKAP
// ============================================

// ============================================
// 1. BINTANG BERTABURAN
// ============================================
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 200;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        const size = Math.random() * 3 + 1;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.setProperty('--duration', (Math.random() * 2 + 1) + 's');
        star.style.animationDelay = Math.random() * 2 + 's';
        starsContainer.appendChild(star);
    }
}

// ============================================
// 2. HATI BERJATUHAN
// ============================================
function createFallingHearts() {
    const container = document.getElementById('heartsContainer');
    const hearts = ['❤️', '💕', '💖', '💗', '💝', '💓'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'falling-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDuration = (Math.random() * 5 + 5) + 's';
        heart.style.animationDelay = '0s';
        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 10000);
    }, 300);
}

// ============================================
// 3. MUSIC PLAYER
// ============================================
let isMusicPlaying = false;
let audioContext = null;
let oscillator = null;
let gainNode = null;
let musicInterval = null;

function toggleMusic() {
    const icon = document.getElementById('musicIcon');
    const status = document.getElementById('musicStatus');

    if (isMusicPlaying) {
        stopMusic();
        icon.className = 'fas fa-music';
        status.textContent = '🎵 Putar Musik';
        document.querySelector('.music-player').classList.remove('playing');
        isMusicPlaying = false;
    } else {
        startMusic();
        icon.className = 'fas fa-music';
        status.textContent = '🎵 Musik Diputar';
        document.querySelector('.music-player').classList.add('playing');
        isMusicPlaying = true;
    }
}

function startMusic() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        oscillator = audioContext.createOscillator();
        gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
        
        oscillator.start();
        
        let noteIndex = 0;
        const notes = [523, 587, 659, 784, 880, 784, 659, 587];
        
        musicInterval = setInterval(() => {
            if (audioContext && oscillator) {
                const freq = notes[noteIndex % notes.length];
                oscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
                noteIndex++;
            }
        }, 300);
        
    } catch (error) {
        console.log('Audio tidak bisa diputar:', error);
    }
}

function stopMusic() {
    if (musicInterval) {
        clearInterval(musicInterval);
        musicInterval = null;
    }
    if (oscillator) {
        try {
            oscillator.stop();
            oscillator.disconnect();
        } catch (e) {}
        oscillator = null;
    }
    if (audioContext) {
        try {
            audioContext.close();
        } catch (e) {}
        audioContext = null;
    }
}

// ============================================
// 4. BUKA KOTAK KADO
// ============================================
function openGift() {
    const giftBox = document.getElementById('giftBox');
    const giftLid = document.getElementById('giftLid');
    const giftContent = document.getElementById('giftContent');
    
    giftLid.classList.add('open');
    
    setTimeout(() => {
        giftBox.classList.add('hidden');
        giftContent.classList.add('show');
        
        startCountdown();
        
        setTimeout(() => {
            const meterFill = document.getElementById('meterFill');
            meterFill.style.width = '100%';
        }, 500);
        
        createMiniConfetti();
        
    }, 800);
}

// ============================================
// 5. COUNTDOWN (HITUNG MUNDUR)
// ============================================
let countdownInterval = null;

function startCountdown() {
    // ⚠️ GANTI TANGGAL DI BAWAH INI DENGAN TANGGAL SPESIAL ANDA
    // Format: YYYY-MM-DDTHH:MM:SS
    // Contoh: '2025-12-25T00:00:00' = 25 Desember 2025
    const targetDate = new Date('2025-12-25T00:00:00').getTime();
    
    countdownInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            clearInterval(countdownInterval);
            document.getElementById('days').textContent = '🎉';
            document.getElementById('hours').textContent = '🎉';
            document.getElementById('minutes').textContent = '🎉';
            document.getElementById('seconds').textContent = '🎉';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

// ============================================
// 6. SURPRISE (KEJUTAN SPESIAL)
// ============================================
function showSurprise() {
    const overlay = document.getElementById('surpriseOverlay');
    overlay.classList.add('show');
    createConfetti();
    
    // Efek suara saat surprise (opsional)
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        osc.start();
        setTimeout(() => {
            osc.stop();
            ctx.close();
        }, 300);
    } catch(e) {}
}

function closeSurprise() {
    const overlay = document.getElementById('surpriseOverlay');
    overlay.classList.remove('show');
    const container = document.getElementById('confettiContainer');
    container.innerHTML = '';
}

// ============================================
// 7. CONFETTI (UNTUK SURPRISE)
// ============================================
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    const colors = ['#ff6b6b', '#ffd700', '#ff4757', '#ff6348', '#ffa502', '#2ed573', '#1e90ff', '#ff6b81', '#ff1493', '#00ff7f'];
    const shapes = ['■', '●', '▲', '★', '♦', '❤', '✦', '♥'];
    
    for (let i = 0; i < 120; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.fontSize = (Math.random() * 25 + 10) + 'px';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 2 + 's';
        confetti.style.transform = 'rotate(' + (Math.random() * 360) + 'deg)';
        container.appendChild(confetti);
    }
}

function createMiniConfetti() {
    const container = document.createElement('div');
    container.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:999;';
    document.body.appendChild(container);
    
    const colors = ['#ff6b6b', '#ffd700', '#ff4757', '#ff6348', '#ffa502', '#2ed573', '#1e90ff'];
    
    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement('div');
        const size = Math.random() * 10 + 4;
        const isCircle = Math.random() > 0.5;
        confetti.style.cssText = `
            position:absolute;
            width:${size}px;
            height:${size}px;
            background:${colors[Math.floor(Math.random() * colors.length)]};
            left:${Math.random() * 100}%;
            top:-10px;
            border-radius:${isCircle ? '50%' : '2px'};
            animation:confettiFall ${Math.random() * 2 + 1}s linear forwards;
            animation-delay:${Math.random() * 1.5}s;
            transform:rotate(${Math.random() * 360}deg);
        `;
        container.appendChild(confetti);
    }
    
    setTimeout(() => {
        container.remove();
    }, 4000);
}

// ============================================
// 8. MEMORY GALLERY (KENANGAN)
// ============================================
// Contoh 1: Pesan Romantis
function showMemory(memory) {
    alert('💕 ' + memory + ' 💕\n\nSetiap momen bersamamu adalah hadiah terindah!\nAku bersyukur memilikimu! 💖');
}

// Contoh 2: Pesan Singkat
function showMemory(memory) {
    alert('💕 ' + memory + ' 💕\n\nTerima kasih untuk semua kenangan indah!\nI Love You! 💖');
}

// Contoh 3: Pesan dengan Emoji
function showMemory(memory) {
    alert('💕 ' + memory + ' 💕\n\n✨ Momen terindah bersamamu! ✨\n🌹 Kamu adalah segalanya! 🌹');
}

// Contoh 4: Pesan Berbeda untuk Setiap Kenangan
function showMemory(memory) {
    let pesan = '';
    
    if (memory === 'Kenapa harus kagum denganmu') {
        pesan = 'Saat pertama kali melihatmu, hatiku bergetar! 💕';
    } else if (memory === 'Pertama kali mengagumimu') {
        pesan = 'Pada awal mengagumimu sebenarnya udah lama banget waktu usbuul lugha entah kenapa ketika melihat  matamu selalu membuat ku salting dan penuh ada rasa suka🔴';
    } else if (memory === 'Mulai ada rasa') {
        pesan = 'Hari itu adalah hari terindah dalam hidupku!, dimana selalu ingin mengobrol dengan mu tapi kehalang gengsi jadinya cuman bisa mengagumi dari balik layar, walupun  dulu sempat ada saingankan yang  suka samamu tapi aku tetap mengagumi dalam diam   🌹';
    } else if (memory === 'Ungkapan') {
        pesan = 'Jadi sekarang apakah kamu menerima perasanku sebagai pacarmu 💖';
    }
    
    alert('💕 ' + memory + ' 💕\n\n' + pesan);
}

// ============================================
// 9. EFEK TYPING UNTUK NAMA
// ============================================
function typeName() {
    const nameElement = document.getElementById('namaPacar');
    const text = '💕 Prista Laura 💕';
    let index = 0;
    
    nameElement.textContent = '';
    
    function type() {
        if (index < text.length) {
            nameElement.textContent += text.charAt(index);
            index++;
            setTimeout(type, 100);
        }
    }
    
    setTimeout(type, 1500);
}

// ============================================
// 10. EFEK TYPING UNTUK PESAN (OPSIONAL)
// ============================================
function typeMessage() {
    const messages = document.querySelectorAll('.love-letter p');
    let index = 0;
    
    function showNext() {
        if (index < messages.length) {
            messages[index].style.opacity = '0';
            messages[index].style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                messages[index].style.opacity = '1';
            }, 100);
            index++;
            setTimeout(showNext, 800);
        }
    }
    
    // Tunggu sampai kado terbuka
    setTimeout(showNext, 2000);
}

// ============================================
// 11. ANIMASI SCROLL (UNTUK MOBILE)
// ============================================
function handleScroll() {
    const card = document.querySelector('.card');
    if (card) {
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        if (isVisible) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    }
}

// ============================================
// 12. INITIALIZATION (MULAI SEMUA)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Buat bintang
    createStars();
    
    // Buat hati berjatuhan
    createFallingHearts();
    
    // Efek typing untuk nama
    typeName();
    
    // Efek typing untuk pesan
    setTimeout(typeMessage, 2000);
    
    // Jika foto gagal dimuat, pakai avatar
    const photo = document.getElementById('photoPacar');
    if (photo) {
        photo.addEventListener('error', function() {
            console.log('⚠️ Foto tidak ditemukan, menggunakan avatar default');
            this.src = 'https://ui-avatars.com/api/?name=Pacar&size=300&background=ff6b6b&color=fff&font-size=0.5';
        });
        
        // Tambahkan efek klik pada foto
        photo.addEventListener('click', function() {
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 500);
            showSurprise();
        });
    }
    
    // Scroll handler
    window.addEventListener('scroll', handleScroll);
    
    console.log('💖 Website untuk pacar tersayang siap! 💖');
    console.log('💕 Klik kotak kado untuk membuka kejutan! 💕');
    console.log('🎵 Tekan M untuk musik');
    console.log('🎁 Tekan S untuk surprise');
    console.log('❌ Tekan ESC untuk tutup surprise');
    console.log('📸 Klik foto untuk surprise!');
});

// ============================================
// 13. KEYBOARD SHORTCUT
// ============================================
document.addEventListener('keydown', function(e) {
    // Tekan 'M' untuk toggle music
    if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMusic();
    }
    
    // Tekan 'S' untuk surprise
    if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        showSurprise();
    }
    
    // Tekan 'Escape' untuk tutup surprise
    if (e.key === 'Escape') {
        closeSurprise();
    }
    
    // Tekan 'R' untuk reset (buka kembali kado)
    if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        const giftBox = document.getElementById('giftBox');
        const giftContent = document.getElementById('giftContent');
        if (giftBox.classList.contains('hidden')) {
            giftBox.classList.remove('hidden');
            giftContent.classList.remove('show');
            document.getElementById('giftLid').classList.remove('open');
        }
    }
});

// ============================================
// 14. PREVENT DEFAULT UNTUK LINK SOSIAL MEDIA
// ============================================
document.querySelectorAll('.social-icons a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const icon = this.querySelector('i');
        if (icon) {
            const message = {
                'fa-instagram': '💕 Follow aku di Instagram! 💕',
                'fa-whatsapp': '💕 Chat aku di WhatsApp! 💕',
                'fa-tiktok': '💕 Lihat TikTokku! 💕',
                'fa-spotify': '💕 Dengarkan playlist cinta kita! 💕'
            };
            alert(message[icon.className.split(' ')[1]] || '💕 Aku sayang kamu! 💕');
        }
    });
});

// ============================================
// 15. LOVE METER INTERAKTIF (KLIK UNTUK ANIMASI)
// ============================================
document.querySelector('.meter-bar')?.addEventListener('click', function() {
    const fill = document.getElementById('meterFill');
    fill.style.width = '0%';
    setTimeout(() => {
        fill.style.width = '100%';
    }, 100);
    
    // Efek hati bertebaran
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = '❤️';
            heart.style.cssText = `
                position:fixed;
                font-size:${Math.random() * 20 + 15}px;
                left:${Math.random() * 100}%;
                top:50%;
                pointer-events:none;
                z-index:999;
                animation:confettiFall ${Math.random() * 2 + 1}s linear forwards;
            `;
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 3000);
        }, i * 50);
    }
});

// ============================================
// 16. SOUND EFFECT UNTUK INTERAKSI
// ============================================
function playClickSound() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        osc.start();
        setTimeout(() => {
            osc.stop();
            ctx.close();
        }, 100);
    } catch(e) {}
}

// Tambahkan sound effect ke tombol surprise
document.querySelector('.surprise-btn button')?.addEventListener('click', function() {
    playClickSound();
});

// ============================================
// 17. CEK BROWSER SUPPORT
// ============================================
function checkBrowserSupport() {
    const isChrome = /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
    const isFirefox = /Firefox/.test(navigator.userAgent);
    const isSafari = /Safari/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent);
    
    console.log('🌐 Browser:', navigator.userAgent);
    if (isChrome) console.log('✅ Chrome detected - Full support');
    else if (isFirefox) console.log('✅ Firefox detected - Full support');
    else if (isSafari) console.log('✅ Safari detected - Full support');
    else console.log('⚠️ Browser mungkin tidak mendukung semua fitur');
}

checkBrowserSupport();

console.log('💖 Website siap digunakan! 💖');
console.log('📌 Tips:');
console.log('   - Klik kotak kado untuk membuka');
console.log('   - Tekan M untuk musik');
console.log('   - Tekan S untuk surprise');
console.log('   - Klik foto untuk efek khusus')
