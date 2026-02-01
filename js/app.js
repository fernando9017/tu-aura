// ✨ Tu Aura - App Logic

class AuraApp {
    constructor() {
        this.currentQuestion = 0;
        this.scores = {};
        this.init();
    }
    
    init() {
        // Initialize scores for each aura
        AURA_KEYS.forEach(aura => this.scores[aura] = 0);
        
        // Generate stars background
        this.generateStars();
    }
    
    generateStars() {
        const container = document.getElementById('stars');
        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 3 + 's';
            star.style.width = star.style.height = (Math.random() * 3 + 1) + 'px';
            container.appendChild(star);
        }
    }
    
    showView(viewId) {
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
        document.getElementById(viewId).classList.add('active');
    }
    
    start() {
        this.currentQuestion = 0;
        AURA_KEYS.forEach(aura => this.scores[aura] = 0);
        this.showQuestion();
        this.showView('viewQuestions');
    }
    
    showQuestion() {
        const q = QUESTIONS[this.currentQuestion];
        const progress = ((this.currentQuestion + 1) / QUESTIONS.length) * 100;
        
        document.getElementById('progressBar').style.width = `${progress}%`;
        document.getElementById('progressText').textContent = `${this.currentQuestion + 1}/${QUESTIONS.length}`;
        document.getElementById('questionText').textContent = q.text;
        
        const optionsEl = document.getElementById('options');
        optionsEl.innerHTML = '';
        
        q.options.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt.text;
            btn.onclick = () => this.selectAnswer(opt.auras);
            optionsEl.appendChild(btn);
        });
        
        // Animate card
        const card = document.getElementById('questionCard');
        card.classList.remove('animate');
        void card.offsetWidth; // Trigger reflow
        card.classList.add('animate');
    }
    
    selectAnswer(auras) {
        // Add scores
        Object.entries(auras).forEach(([aura, points]) => {
            this.scores[aura] += points;
        });
        
        // Vibrate
        if (navigator.vibrate) navigator.vibrate(30);
        
        // Next question or analyze
        this.currentQuestion++;
        if (this.currentQuestion >= QUESTIONS.length) {
            this.analyze();
        } else {
            this.showQuestion();
        }
    }
    
    analyze() {
        this.showView('viewAnalyzing');
        
        const messages = [
            "Leyendo tu vibración...",
            "Conectando con tu energía...",
            "Identificando tu frecuencia...",
            "Revelando tu aura..."
        ];
        
        let i = 0;
        const textEl = document.getElementById('analyzingText');
        
        const interval = setInterval(() => {
            i++;
            if (i < messages.length) {
                textEl.textContent = messages[i];
            } else {
                clearInterval(interval);
                this.showResult();
            }
        }, 800);
    }
    
    showResult() {
        // Find dominant aura
        const sortedAuras = Object.entries(this.scores)
            .sort((a, b) => b[1] - a[1]);
        
        const dominantAuraKey = sortedAuras[0][0];
        const aura = AURAS[dominantAuraKey];
        
        // Update UI
        document.getElementById('auraEmoji').textContent = aura.emoji;
        document.getElementById('auraColor').textContent = aura.name.replace('Aura ', '');
        document.getElementById('auraColor').style.color = aura.color;
        document.getElementById('auraMeaning').textContent = aura.meaning;
        document.getElementById('auraAdvice').textContent = aura.advice;
        
        // Set glow effect
        const glow = document.getElementById('auraGlow');
        glow.style.background = aura.gradient;
        
        // Set card border
        const card = document.getElementById('resultCard');
        card.style.borderColor = aura.color;
        
        // Traits
        const traitsList = document.getElementById('traitsList');
        traitsList.innerHTML = '';
        aura.traits.forEach(trait => {
            const span = document.createElement('span');
            span.className = 'trait';
            span.textContent = trait;
            span.style.borderColor = aura.color;
            span.style.color = aura.color;
            traitsList.appendChild(span);
        });
        
        // Store result for sharing
        this.result = {
            aura: dominantAuraKey,
            data: aura
        };
        
        this.showView('viewResult');
        
        // Trigger confetti-like effect
        this.sparkle();
    }
    
    sparkle() {
        const colors = ['#9333EA', '#3B82F6', '#22C55E', '#EAB308', '#EC4899', '#F97316'];
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.style.left = Math.random() * 100 + 'vw';
                sparkle.style.top = Math.random() * 50 + 'vh';
                sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
                document.body.appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 1500);
            }, i * 50);
        }
    }
    
    share() {
        const aura = this.result.data;
        const text = `✨ Mi aura es ${aura.name} ${aura.emoji}\n\n"${aura.meaning.slice(0, 100)}..."\n\n¿De qué color es la tuya?\n👉 https://fernando9017.github.io/tu-aura/`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Mi Aura ✨',
                text: text,
                url: 'https://fernando9017.github.io/tu-aura/'
            }).catch(() => this.copyToClipboard(text));
        } else {
            this.copyToClipboard(text);
        }
    }
    
    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            alert('¡Copiado! Pégalo donde quieras compartir ✨');
        });
    }
    
    restart() {
        this.currentQuestion = 0;
        AURA_KEYS.forEach(aura => this.scores[aura] = 0);
        this.showView('viewIntro');
    }
}

// Initialize
const app = new AuraApp();
