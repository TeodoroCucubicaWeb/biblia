    // BANCO DE DADOS (Mesmo anterior, mantenha a lista allQuestions aqui)
    const allQuestions = [

    // --- NÍVEL 1: CORDEIRINHO (Fácil) ---
    { q: "Qual o primeiro livro da Bíblia?", options: ["Êxodo", "Salmos", "Gênesis", "Mateus"], correct: 2, ref: "Gênesis 1:1", level: 1 },

    { q: "Quem construiu a arca para o dilúvio?", options: ["Moisés", "Noé", "Abraão", "Ló"], correct: 1, ref: "Gênesis 6:14", level: 1 },

    { q: "Quem derrotou o gigante Golias?", options: ["Saul", "Salomão", "Sansão", "Davi"], correct: 3, ref: "1 Samuel 17", level: 1 },

    { q: "Quantos mandamentos Deus deu a Moisés?", options: ["5", "7", "10", "12"], correct: 2, ref: "Êxodo 20", level: 1 },

    { q: "Quem foi traído por 30 moedas de prata?", options: ["Jesus", "Pedro", "Paulo", "João"], correct: 0, ref: "Mateus 26:15", level: 1 },

    { q: "Qual o nome da mãe de Jesus?", options: ["Marta", "Isabel", "Maria", "Madalena"], correct: 2, ref: "Lucas 1:30", level: 1 },

    { q: "Quem foi jogado na cova dos leões?", options: ["Daniel", "José", "Elias", "Jeremias"], correct: 0, ref: "Daniel 6", level: 1 },

    { q: "O mar que Moisés abriu foi o Mar...?", options: ["Morto", "Caspio", "da Galileia", "Vermelho"], correct: 3, ref: "Êxodo 14:21", level: 1 },

    { q: "Quem foi o homem mais forte da Bíblia?", options: ["Gideão", "Sansão", "Baraque", "Davi"], correct: 1, ref: "Juízes 16", level: 1 },

    { q: "Jesus nasceu em qual cidade?", options: ["Jerusalém", "Nazaré", "Belém", "Jericó"], correct: 2, ref: "Mateus 2:1", level: 1 },

    { q: "Quem foi o 'Pai da Fé'?", options: ["Abraão", "Isaque", "Jacó", "José"], correct: 0, ref: "Gênesis 15", level: 1 },

    { q: "Quantos discípulos Jesus escolheu?", options: ["10", "12", "7", "40"], correct: 1, ref: "Mateus 10:1", level: 1 },

    { q: "Qual pássaro Noé soltou primeiro da arca?", options: ["Pomba", "Águia", "Corvo", "Beija-flor"], correct: 2, ref: "Gênesis 8:7", level: 1 },

    { q: "Quem foi vendido pelos irmãos como escravo?", options: ["Benjamim", "José", "Rúben", "Levi"], correct: 1, ref: "Gênesis 37:28", level: 1 },

    { q: "Qual o último livro da Bíblia?", options: ["Judas", "Apocalipse", "Malaquias", "Hebreus"], correct: 1, ref: "Apocalipse 1:1", level: 1 },

    { q: "Quem subiu ao céu num redemoinho?", options: ["Elias", "Eliseu", "Enoque", "Moisés"], correct: 0, ref: "2 Reis 2:11", level: 1 },

    { q: "Onde Jesus foi crucificado?", options: ["Monte das Oliveiras", "Gólgota", "Sinai", "Ararate"], correct: 1, ref: "João 19:17", level: 1 },

    { q: "Quem era o irmão de Moisés?", options: ["Josué", "Calebe", "Arão", "Hur"], correct: 2, ref: "Êxodo 4:14", level: 1 },

    { q: "Quantos dias Jesus jejuou no deserto?", options: ["7", "12", "30", "40"], correct: 3, ref: "Mateus 4:2", level: 1 },

    { q: "Qual o nome do jardim onde viviam Adão e Eva?", options: ["Getsêmani", "Éden", "Jericó", "Canaã"], correct: 1, ref: "Gênesis 2:8", level: 1 },

    // --- NÍVEL 2: DISCÍPULO (Médio) ---
    { q: "Qual o livro mais longo da Bíblia?", options: ["Gênesis", "Isaías", "Salmos", "Jeremias"], correct: 2, ref: "Livro de Salmos", level: 2 },

    { q: "Quem liderou a conquista de Jericó e as muralhas caíram?", options: ["Calebe", "Josué", "Gideão", "Samuel"], correct: 1, ref: "Josué 6", level: 2 },

    { q: "Qual o nome do monte onde Elias desafiou os profetas de Baal?", options: ["Sinai", "Nebo", "Tabor", "Carmelo"], correct: 3, ref: "1 Reis 18", level: 2 },

    { q: "Qual rei babilônico viu a escrita na parede durante um banquete?", options: ["Belsazar", "Dario", "Ciro", "Nabucodonosor"], correct: 0, ref: "Daniel 5", level: 2 },

    { q: "Zaqueu, o cobrador de impostos, subiu em qual árvore para ver Jesus?", options: ["Oliveira", "Figueira Brava", "Cedro", "Palmeira"], correct: 1, ref: "Lucas 19:4", level: 2 },

     { q: "Quem foi a rainha que salvou o povo judeu da destruição na Pérsia?", options: ["Rute", "Ester", "Vasti", "Jezabel"], correct: 1, ref: "Livro de Ester", level: 2 },

    { q: "Qual discípulo é conhecido por ter duvidado da ressurreição?", options: ["Filipe", "Tomé", "Bartolomeu", "Judas Tadeu"], correct: 1, ref: "João 20:24", level: 2 },

     { q: "Qual era o nome de batismo do apóstolo Paulo?", options: ["Barnabé", "Saulo", "Cefas", "Marcos"], correct: 1, ref: "Atos 9:11", level: 3 },

    { q: "Qual rei de Judá viu o sol retroceder dez graus como sinal?", options: ["Josias", "Ezequias", "Manassés", "Uzias"], correct: 1, ref: "2 Reis 20:11", level: 3 },

    { q: "Quantos anos durou a construção do Templo de Salomão?", options: ["3 anos", "7 anos", "12 anos", "40 anos"], correct: 1, ref: "1 Reis 6:38", level: 3 },

    { q: "Qual o nome do lugar onde Jesus suou gotas de sangue antes de ser preso?", options: ["Gólgota", "Sinai", "Getsêmani", "Sion"], correct: 2, ref: "Lucas 22:44", level: 3 },

    { q: "Quem escreveu o livro de Hebreus (segundo a tradição mais debatida)?", options: ["Paulo", "Apolo", "Barnabé", "Autor Desconhecido"], correct: 3, ref: "Cânon NT", level: 3 },


    { q: "Quem escreveu a maioria das epístolas?", options: ["Pedro", "João", "Tiago", "Paulo"], correct: 3, ref: "Novo Testamento", level: 2 },

    { q: "Qual discípulo andou sobre as águas com Jesus?", options: ["João", "André", "Pedro", "Tiago"], correct: 2, ref: "Mateus 14:29", level: 2 },

    { q: "Quem sucedeu Moisés na liderança de Israel?", options: ["Calebe", "Josué", "Gideão", "Samuel"], correct: 1, ref: "Josué 1:1", level: 2 },

    { q: "Onde os discípulos foram chamados cristãos pela primeira vez?", options: ["Roma", "Antioquia", "Jerusalém", "Éfeso"], correct: 1, ref: "Atos 11:26", level: 2 },

    { q: "Qual o nome do monte onde Deus deu a Lei a Moisés?", options: ["Horebe/Sinai", "Nebo", "Tabor", "Carmelo"], correct: 0, ref: "Êxodo 19", level: 2 },

    { q: "Quem era o rei de Israel quando Davi o enfrentou?", options: ["Salomão", "Saul", "Acabe", "Roboão"], correct: 1, ref: "1 Samuel 17", level: 2 },

    { q: "Quantos livros tem o Novo Testamento?", options: ["22", "27", "39", "66"], correct: 1, ref: "Cânon Bíblico", level: 2 },

    { q: "Qual o primeiro milagre de Jesus relatado em João?", options: ["Cura de um cego", "Multiplicação de pães", "Andar sobre o mar", "Água em vinho"], correct: 3, ref: "João 2:11", level: 2 },

    { q: "Quem foi o sucessor do profeta Elias?", options: ["Isaías", "Eliseu", "Samuel", "Natã"], correct: 1, ref: "2 Reis 2", level: 2 },

    { q: "Qual era a profissão de Lucas?", options: ["Pescador", "Médico", "Cobrador de impostos", "Carpinteiro"], correct: 1, ref: "Colossenses 4:14", level: 2 },

    { q: "Quem foi a esposa de Isaque?", options: ["Raquel", "Lia", "Sara", "Rebeca"], correct: 3, ref: "Gênesis 24", level: 2 },

    { q: "Em qual ilha João escreveu o Apocalipse?", options: ["Creta", "Chipre", "Patmos", "Malta"], correct: 2, ref: "Apocalipse 1:9", level: 2 },

    { q: "Quem era o rei de Babilônia que teve o sonho da estátua?", options: ["Belsazar", "Dario", "Ciro", "Nabucodonosor"], correct: 3, ref: "Daniel 2", level: 2 },

    { q: "Qual o nome do mar onde Jesus acalmou a tempestade?", options: ["Mar Morto", "Mar da Galileia", "Mar Vermelho", "Mar Mediterrâneo"], correct: 1, ref: "Mateus 8:23", level: 2 },

    { q: "Quantas tribos de Israel existiam?", options: ["10", "12", "3", "7"], correct: 1, ref: "Gênesis 49", level: 2 },

    { q: "Quem foi o homem que viveu mais tempo na Bíblia?", options: ["Enoque", "Adão", "Matusalém", "Noé"], correct: 2, ref: "Gênesis 5:27", level: 2 },

    { q: "Qual o nome da torre que os homens tentaram construir até o céu?", options: ["Babel", "Sinear", "Betel", "Sião"], correct: 0, ref: "Gênesis 11", level: 2 },

    { q: "Quem foi o profeta que fugiu de Jezabel?", options: ["Elias", "Jeremias", "Amós", "Obadias"], correct: 0, ref: "1 Reis 19", level: 2 },

    { q: "Qual discípulo era conhecido como o 'Duvidoso'?", options: ["Filipe", "Tomé", "Bartolomeu", "Judas Tadeu"], correct: 1, ref: "João 20:24", level: 2 },

    // --- NÍVEL 3: MESTRE (Difícil) ---
    { q: "Qual o livro mais curto do Antigo Testamento?", options: ["Ageu", "Naum", "Obadias", "Sofonias"], correct: 2, ref: "Obadias 1:1", level: 3 },
    { q: "Qual o significado do nome 'Emanuel'?", options: ["Deus é amor", "Deus conosco", "Deus é luz", "Deus é paz"], correct: 1, ref: "Mateus 1:23", level: 3 },
    { q: "Quem foi o autor do Salmo 90?", options: ["Davi", "Asafe", "Salomão", "Moisés"], correct: 3, ref: "Salmo 90:1", level: 3 },
    { q: "Qual o nome do anjo que apareceu a Maria?", options: ["Miguel", "Rafael", "Gabriel", "Uriel"], correct: 2, ref: "Lucas 1:26", level: 3 },
    { q: "Quem era o avô do rei Davi?", options: ["Jessé", "Boaz", "Obede", "Salmon"], correct: 2, ref: "Rute 4:21-22", level: 3 },
    { q: "Em que língua o Antigo Testamento foi escrito originalmente?", options: ["Grego", "Aramaico", "Hebraico", "Latim"], correct: 2, ref: "História Bíblica", level: 3 },
    { q: "Quem foi o sumo sacerdote que julgou Jesus?", options: ["Anás", "Caifás", "Herodes", "Pilatos"], correct: 1, ref: "Mateus 26:57", level: 3 },
    { q: "Qual o nome da cidade para onde Jonas tentou fugir?", options: ["Tarsis", "Nínive", "Jope", "Sodoma"], correct: 0, ref: "Jonas 1:3", level: 3 },
    { q: "Quantos anos o povo de Israel ficou cativo na Babilônia?", options: ["40", "70", "100", "400"], correct: 1, ref: "Jeremias 25:11", level: 3 },
    { q: "Qual o nome do marido de Débora?", options: ["Baraque", "Lapidote", "Abimeleque", "Eglom"], correct: 1, ref: "Juízes 4:4", level: 3 },
    { q: "Quem foi o primeiro rei de Israel?", options: ["Davi", "Salomão", "Saul", "Samuel"], correct: 2, ref: "1 Samuel 10", level: 3 },
    { q: "Qual o nome do pai de João Batista?", options: ["Zacarias", "José", "Simeão", "Levi"], correct: 0, ref: "Lucas 1:13", level: 3 },
    { q: "Qual praga do Egito não pôde ser imitada pelos magos de Faraó?", options: ["Rãs", "Sangue", "Piolhos", "Gafanhotos"], correct: 2, ref: "Êxodo 8:18", level: 3 },
    { q: "Quem era a irmã de Moisés e Arão?", options: ["Rute", "Miriã", "Noemi", "Raabe"], correct: 1, ref: "Êxodo 15:20", level: 3 },
    { q: "Quem escreveu o livro de Lamentações?", options: ["Isaías", "Ezequiel", "Jeremias", "Daniel"], correct: 2, ref: "Tradição Bíblica", level: 3 },
    { q: "Qual o nome da região onde ficava o Jardim do Éden?", options: ["Mesopotâmia", "Canaã", "Sinear", "Assíria"], correct: 0, ref: "Gênesis 2:10-14", level: 3 },
    { q: "Quantos capítulos tem o livro de Isaías?", options: ["50", "150", "66", "119"], correct: 2, ref: "Livro de Isaías", level: 3 },
    { q: "Quem foi a rainha que visitou Salomão para testar sua sabedoria?", options: ["Rainha de Sabá", "Rainha Ester", "Rainha Vasti", "Jezabel"], correct: 0, ref: "1 Reis 10", level: 3 },
    { q: "Qual o nome do poço onde Jesus falou com a mulher samaritana?", options: ["Poço de Isaque", "Poço de Jacó", "Poço de Abraão", "Poço de Siloé"], correct: 1, ref: "João 4:6", level: 3 },
    { q: "Quem foi o primeiro mártir cristão?", options: ["Tiago", "Estêvão", "Pedro", "Paulo"], correct: 1, ref: "Atos 7:59", level: 3 }
];



    let userName = "";
    let currentLevel = 1;
    let questionsPool = [];
    let currentIdx = 0;
    let score = 0;
    let correctInLevel = 0;
    
    // Variáveis do Cronómetro
    let timerInterval;
    let timeLeft = 30;

    function startGame() {
        userName = document.getElementById('user-name').value.trim();
        if(!userName) { alert("Por favor, diz-nos o teu nome!"); return; }
        document.getElementById('screen-start').classList.add('hidden');
        document.getElementById('screen-game').classList.remove('hidden');
        document.getElementById('player-tag').innerText = `👤 ${userName}`;
        loadLevel(1);
    }

    function loadLevel(lvl) {
        currentLevel = lvl;
        currentIdx = 0;
        correctInLevel = 0;
        const badges = ["", "Cordeirinho", "Discípulo", "Mestre"];
        document.getElementById('level-badge').innerText = badges[lvl];
        questionsPool = allQuestions.filter(q => q.level === lvl).sort(() => Math.random() - 0.5).slice(0, 20);
        renderQuestion();
    }

    function renderQuestion() {
        clearInterval(timerInterval); // Para o timer anterior
        startTimer(); // Inicia novo timer

        const q = questionsPool[currentIdx];
        document.getElementById('question-text').innerText = q.q;
        document.getElementById('current-num').innerText = currentIdx + 1;
        document.getElementById('progress-bar').style.width = `${(currentIdx / 20) * 100}%`;
        document.getElementById('feedback-area').classList.add('hidden');
        document.getElementById('next-btn').classList.add('hidden');

        const container = document.getElementById('options-container');
        container.innerHTML = "";

        q.options.forEach((opt, i) => {
            const btn = document.createElement('div');
            btn.className = 'option-btn';
            btn.innerHTML = `<span style="margin-right: 15px; opacity: 0.5; font-weight: 700;">${String.fromCharCode(65 + i)}</span> ${opt}`;
            btn.onclick = () => checkAnswer(i);
            container.appendChild(btn);
        });
    }

    function startTimer() {
    timeLeft = 30;
    const timerBar = document.getElementById('timer-bar');
    const timerNum = document.getElementById('timer-number');
    
    // Reseta o visual para o início
    timerBar.style.width = "100%";
    timerBar.style.background = "var(--danger)";
    timerNum.innerText = "30s";

    timerInterval = setInterval(() => {
        timeLeft--;
        
        // Atualiza o número e a largura da barra
        timerNum.innerText = timeLeft + "s";
        timerBar.style.width = (timeLeft / 30 * 100) + "%";

        // Muda a cor para dar alerta quando faltar 10 segundos
        if (timeLeft <= 10) {
            timerBar.style.background = "#ff9f43"; 
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeOut();
        }
    }, 1000);
}


    function timeOut() {
        const feed = document.getElementById('feedback-area');
        const options = document.querySelectorAll('.option-btn');
        options.forEach(opt => opt.style.pointerEvents = "none");
        
        feed.style.background = "#fff3cd";
        feed.style.color = "#856404";
        feed.innerHTML = `<strong>O tempo acabou!</strong><br>A resposta certa era a ${String.fromCharCode(65 + questionsPool[currentIdx].correct)}.`;
        feed.classList.remove('hidden');
        document.getElementById('next-btn').classList.remove('hidden');
    }

    function checkAnswer(choice) {
        clearInterval(timerInterval); // Para o tempo assim que o usuário clica
        const q = questionsPool[currentIdx];
        const options = document.querySelectorAll('.option-btn');
        const feed = document.getElementById('feedback-area');
        
        options.forEach(opt => opt.style.pointerEvents = "none");

        if(choice === q.correct) {
            options[choice].classList.add('correct');
            score += 100;
            correctInLevel++;
            feed.style.background = "#eafaf1";
            feed.style.color = "#27ae60";
            feed.innerHTML = `<strong>Correto, ${userName}!</strong><br>Ref: ${q.ref}`;
        } else {
            options[choice].classList.add('wrong');
            options[q.correct].classList.add('correct');
            feed.style.background = "#fdedec";
            feed.style.color = "#e74c3c";
            feed.innerHTML = `<strong>Atenção, ${userName}!</strong> Erraste.<br>Ref: ${q.ref}`;
        }

        feed.classList.remove('hidden');
        document.getElementById('next-btn').classList.remove('hidden');
    }

    function handleNext() {
        currentIdx++;
        if(currentIdx < questionsPool.length) {
            renderQuestion();
        } else {
            showLevelResult();
        }
    }

        function showLevelResult() {
        clearInterval(timerInterval);
        document.getElementById('screen-game').classList.add('hidden');
        const screenRes = document.getElementById('screen-result');
        screenRes.classList.remove('hidden');
        
        const passed = correctInLevel >= 2; // 10% de 20 = 2

        if(passed) {
            // SE PASSOU E AINDA NÃO É O ÚLTIMO NÍVEL
            if(currentLevel < 3) {
                document.getElementById('result-icon').innerText = "✨";
                document.getElementById('result-title').innerText = "Nível Superado!";
                document.getElementById('result-msg').innerText = `Muito bem, ${userName}! Acertaste ${correctInLevel} de 20. Estás pronto para o próximo desafio?`;
                document.getElementById('score-final').innerText = `Total acumulado: ${score} pts`;
                
                const btnAction = document.getElementById('result-action');
                btnAction.innerText = "Subir de Nível";
                btnAction.onclick = () => {
                    screenRes.classList.add('hidden');
                    document.getElementById('screen-game').classList.remove('hidden');
                    loadLevel(currentLevel + 1);
                };
            } 
            // SE PASSOU E JÁ CONCLUIU O NÍVEL 3 (MESTRE)
            else {
                document.getElementById('result-icon').innerText = "👑";
                document.getElementById('result-title').innerText = "Mestre da Palavra!";
                document.getElementById('result-msg').innerText = `Incrível, ${userName}! Concluíste todos os níveis e provaste que conheces bem a Bíblia!`;
                document.getElementById('score-final').innerText = `Pontuação Final: ${score} pts`;
                
                const btnAction = document.getElementById('result-action');
                btnAction.innerText = "Jogar Novamente";
                btnAction.onclick = () => location.reload(); // Recarrega o site para começar do zero
            }
        } else {
            // SE NÃO PASSOU (MENOS DE 10% DE ACERTOS)
            document.getElementById('result-icon').innerText = "📖";
            document.getElementById('result-title').innerText = "Continue Estudando";
            document.getElementById('result-msg').innerText = `${userName}, precisavas de 2 acertos, mas fizeste apenas ${correctInLevel}.`;
            document.getElementById('score-final').innerText = "Não desistas!";
            
            const btnAction = document.getElementById('result-action');
            btnAction.innerText = "Tentar este nível novamente";
            btnAction.onclick = () => {
                screenRes.classList.add('hidden');
                document.getElementById('screen-game').classList.remove('hidden');
                loadLevel(currentLevel);
            };
        }
    }

