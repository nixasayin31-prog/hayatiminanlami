function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
    if(pageId === 'game') startQuiz();
}

// Kalpler
function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
    document.getElementById('bg-animation').appendChild(heart);
    setTimeout(() => heart.remove(), 7000);
}
setInterval(createHeart, 500);

// --- 5 SORULUK AŞK TESTİ ---
const questions = [
    { q: "En sevdiğim yemek hangisidir?", a: ["Hamburger", "Pilav", "Pizza", "Makarna"], c: 3 },
    { q: "Seninle en çok yapmayı sevdiğim aktivite?", a: ["Dışarı çıkmak", "Seninle vakit geçirmek", "Film izlemek", "Oyun oynamak"], c: 1 },
    { q: "Benim doğum günüm tam olarak ne zaman?", a: ["1 Mayıs", "2 Mayıs", "3 Mayıs", "4 Mayıs"], c: 1 },
    { q: "Gelecekte en büyük hayalim nedir?", a: ["Zengin olmak", "Seninle mutlu bir yuva", "Dünya turu", "Kariyer yapmak"], c: 1 },
    { q: "Hangi aracı daha çok severim?", a: ["Lüks Araba", "Bilgisayar", "Hızlı Motor", "Yat"], c: 2 }
];

let curQ = 0, score = 0;

function startQuiz() {
    curQ = 0; score = 0;
    document.getElementById('quiz-container').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    loadQ();
}

function loadQ() {
    const q = questions[curQ];
    document.getElementById('question-text').innerText = `${curQ + 1}. ${q.q}`;
    const div = document.getElementById('options-buttons');
    div.innerHTML = '';
    q.a.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.className = 'quiz-opt';
        btn.onclick = () => {
            if(i === q.c) score++;
            curQ++;
            if(curQ < questions.length) loadQ();
            else finishQuiz();
        };
        div.appendChild(btn);
    });
}

function finishQuiz() {
    document.getElementById('quiz-container').style.display = 'none';
    const res = document.getElementById('quiz-result');
    res.style.display = 'block';
    document.getElementById('result-score').innerText = `Skorun: ${score} / ${questions.length}`;
    document.getElementById('result-message').innerText = score === 5 ? "Vay canına! Beni benden daha iyi tanıyorsun Nisa'm. Seni çok seviyorum! ❤️" : "Beni tanıdığını biliyorum, kalbin bende olduğu sürece gerisi önemli değil! ❤️";
}
