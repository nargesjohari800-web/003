// دکمه خیر جا به جا میشه
const noBtn = document.getElementById('no');
noBtn.addEventListener('mouseover', () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    noBtn.style.transform = `translate(${x}px,${y}px)`;
});

// دکمه بله
const yesBtn = document.getElementById('yes');
const result = document.getElementById('result');
const img0 = document.getElementById('img0');

yesBtn.addEventListener('click', () => {
    startConfetti();          // اجرای افکت
    result.style.display = 'flex'; // نمایش نتیجه
    img0.style.display = 'none';   // پنهان شدن عکس اول
});

// ----- افکت کنفِتی -----
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let pieces = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function startConfetti() {
    pieces = [];
    for (let i = 0; i < 150; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            w: 10,
            h: 10,
            color: `hsl(${Math.random() * 360},100%,50%)`,
            dy: Math.random() * 3 + 2,
            dx: Math.random() * 2 - 1
        });
    }
    requestAnimationFrame(update);
}

function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let p of pieces) {
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.w, p.h);
        p.y += p.dy;
        p.x += p.dx;
        if (p.y > canvas.height) {
            p.y = -10;
        }
    }
    requestAnimationFrame(update);
}
