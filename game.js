function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
    if(pageId === 'game') startQuiz();
}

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

const questions = [
    { q: "En sevdiğim yemek nedir?", a: ["Hamburger", "Pilav", "Pizza", "Makarna"], c: 1 },
    { q: "En sevdiğim aktivite?", a: ["Oyun", "Dışarı çıkmak", "Seninle vakit geçirmek", "Uyumak"], c: 2 },
    { q: "Ben olsam hangisi?", a: ["Araba", "Bilgisayar", "Motor", "Tekne"], c: 2 }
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
    document.getElementById('question-text').innerText = q.q;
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
            else {
                document.getElementById('quiz-container').style.display = 'none';
                document.getElementById('quiz-result').style.display = 'block';
                document.getElementById('result-score').innerText = `Skor: ${score}/${questions.length}`;
            }
        };
        div.appendChild(btn);
    });
}