const start_screen = document.getElementById("start_screen");
const quiz_screen = document.getElementById("quiz_screen");
const result_screen = document.getElementById("result_screen");
const start_button = document.getElementById("start_button");
const restart_button = document.getElementById("restart_button");
const question_text = document.getElementById("question_text");
const question_count = document.getElementById("question_count");
const timer_text = document.getElementById("timer_text");
const score_text = document.getElementById("score_text");
const final_score_text = document.getElementById("final_score_text");
const option_buttons = document.querySelectorAll(".option_button");
const menu_button = document.getElementById("menu_button");
const score_board = document.getElementById("score_board");
const score_list = document.getElementById("score_list");

let answer_timeout;

const history_questions = [
    {
        question: "Who was India's first chess Grandmaster?",
        options: ["Dibyendu Barua", "Pentala Harikrishna", "Viswanathan Anand", "Pravin Thipsay"],
        answer: 2
    },
    {
        question: "Which Indian chess player became the youngest undisputed World Champion in 2024?",
        options: ["Gukesh D", "R. Praggnanandhaa", "Arjun Erigaisi", "Vidit Gujrathi"],
        answer: 0
    },
    {
        question: "Who was the first Indian woman to earn the Grandmaster title?",
        options: ["Harika Dronavalli", "R. Vaishali", "Divya Deshmukh", "Koneru Humpy"],
        answer: 3
    },
    {
        question: "Which two Indian teams won gold medals at the 2024 Chess Olympiad?",
        options: ["Open and Junior teams", "Open and Women's teams", "Women's and Junior teams", "Only the Open team"],
        answer: 1
    },
    {
        question: "Who won the FIDE Women's World Cup in 2025?",
        options: ["Koneru Humpy", "Divya Deshmukh", "Harika Dronavalli", "R. Vaishali"],
        answer: 1
    },
    {
        question: "Which Indian chess siblings both hold the Grandmaster title?",
        options: ["Gukesh and Arjun", "R. Praggnanandhaa and R. Vaishali", "Anand and Harikrishna", "Koneru Humpy and Harika"],
        answer: 1
    },
    {
        question: "Which ancient Indian game is widely regarded as an early predecessor of modern chess?",
        options: ["Chaturanga", "Pachisi", "Kabaddi", "Moksha Patam"],
        answer: 0
    },
    {
        question: "Which Indian chess player has won five World Championship titles?",
        options: ["Gukesh D", "R. Praggnanandhaa", "Viswanathan Anand", "Koneru Humpy"],
        answer: 2
    },
    {
        question: "Who was the first officially recognised World Chess Champion?",
        options: ["Bobby Fischer", "Garry Kasparov", "José Raúl Capablanca", "Wilhelm Steinitz"],
        answer: 3
    },
    {
        question: "Who became World Champion after defeating Boris Spassky in 1972?",
        options: ["Bobby Fischer", "Mikhail Tal", "Anatoly Karpov", "Garry Kasparov"],
        answer: 0
    }
];


const knowledge_questions = [
    {
        question: "Which chess piece is the only one that can jump over other pieces in a normal move?",
        options: ["Bishop", "Knight", "Rook", "Queen"],
        answer: 1
    },
    {
        question: "How does a bishop move?",
        options: ["Horizontally", "Vertically", "Diagonally", "In an L-shape"],
        answer: 2
    },
    {
        question: "How many squares can a pawn move forward from its starting position if the path is clear?",
        options: ["One or two", "One only", "Two only", "Three"],
        answer: 0
    },
    {
        question: "What is the special move involving a king and rook called?",
        options: ["Promotion", "En Passant", "Check", "Castling"],
        answer: 3
    },
    {
        question: "What is En Passant?",
        options: ["A special king move", "A special pawn capture", "A type of checkmate", "A queen promotion"],
        answer: 1
    },
    {
        question: "Which pieces can a pawn promote into?",
        options: ["Queen only", "King or queen", "Queen, rook, bishop or knight", "Any piece on the board"],
        answer: 2
    },
    {
        question: "How many squares can a king normally move in a single move?",
        options: ["Two squares in any direction", "Three squares horizontally", "Any number of diagonal squares", "One square in any direction"],
        answer: 3
    },
    {
        question: "What is a stalemate?",
        options: ["A player is in checkmate", "A player has no legal moves, but their king is not in check", "Both kings are in check", "A player loses their queen"],
        answer: 1
    },
    {
        question: "What happens when a player's king is checkmated?",
        options: ["The game continues", "The player gets another turn", "The player loses the game", "The game automatically becomes a draw"],
        answer: 2
    },
    {
        question: "Can a player castle if their king is currently in check?",
        options: ["Yes, kingside only", "Yes, queenside only", "Yes, if the rook is not attacked", "No"],
        answer: 3
    }
];

let current_questions = history_questions;
let current_index = 0;
let score = 0;
let timer_left;
let timer_id;

function show_question() {
    // 1. Get the current question object from the array
    const q = current_questions[current_index];

    // 2. Show the question text
    question_text.textContent = q.question;

    // 3. Show "Question 1 / 10" (index starts at 0, so add 1)
    question_count.textContent = `Question ${current_index + 1} / ${current_questions.length}`;

    // 4. Put each option into its button
    for (let i = 0; i < 4; i++) {
        option_buttons[i].textContent = q.options[i];
        option_buttons[i].classList.remove("correct", "wrong");
        option_buttons[i].disabled = false;
    }
}

function start_quiz() {
    clearTimeout(answer_timeout);
    current_questions = shuffle([...history_questions, ...knowledge_questions]).slice(0, 10);
    current_index = 0;
    score = 0;
    score_text.textContent = "Score: 0";

    start_screen.hidden = true;
    result_screen.hidden = true;
    quiz_screen.hidden = false;

    show_question();
    start_timer();
}

function show_results() {
    clearTimeout(answer_timeout);
    clearInterval(timer_id);
    quiz_screen.hidden = true;
    result_screen.hidden = false;
    final_score_text.textContent = `You scored ${score} / ${current_questions.length}`;

    const best = get_scores()[0] || 0;
    if (score > best) {
        final_score_text.textContent += " New high score! 🎉";
    }
    save_score(score);
}

function select_answer(chosen) {
    const q = current_questions[current_index];

    if (chosen === q.answer) {
        // Right answer: score goes up, the clicked button turns green
        score++;
        option_buttons[chosen].classList.add("correct");
    }
    else {
        // Wrong answer: the clicked button turns red...
        option_buttons[chosen].classList.add("wrong");
        // ...and the right one turns green, so the player sees the answer
        option_buttons[q.answer].classList.add("correct");
    }

    for (let i = 0; i < 4; i++) {
        option_buttons[i].disabled = true;
    }
    score_text.textContent = `Score: ${score}`;
    answer_timeout = setTimeout(next_question, 1000);
}

function start_timer() {
    clearInterval(timer_id);          // stop any old timer first (no double speed!)
    timer_left = 180;                 // 3 minutes in seconds
    show_time();
    timer_id = setInterval(tick, 1000);
}

function tick() {
    timer_left--;
    show_time();

    if (timer_left <= 0) {
        show_results();
    }
}

function show_time() {
    const minutes = Math.floor(timer_left / 60);
    const seconds = String(timer_left % 60).padStart(2, "0");
    timer_text.textContent = `Time: ${minutes}:${seconds}`;
}

function shuffle(array) {
    const copy = [...array];                      // copy, so the original stays in order
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));   // random position from 0 to i
        [copy[i], copy[j]] = [copy[j], copy[i]];          // swap the two
    }
    return copy;
}

function next_question() {
    current_index++;

    if (current_index < current_questions.length) {
        show_question();
    }
    else {
        show_results();
    }
}

function go_to_menu() {
    clearTimeout(answer_timeout);
    clearInterval(timer_id);
    result_screen.hidden = true;
    quiz_screen.hidden = true;
    start_screen.hidden = false;
    show_scores();
}

function get_scores() {
    return JSON.parse(localStorage.getItem("chessji_scores")) || [];
}

function save_score(new_score) {
    const scores = get_scores();
    scores.push(new_score);
    scores.sort((a, b) => b - a);      // highest first
    localStorage.setItem("chessji_scores", JSON.stringify(scores.slice(0, 5)));  // keep top 5
}

function show_scores() {
    const scores = get_scores();
    if (scores.length === 0) {
        score_board.hidden = true;     // nothing played yet, so keep it hidden
        return;
    }

    score_list.innerHTML = "";         // clear the old list
    for (const s of scores) {
        const item = document.createElement("li");
        item.textContent = `${s} / 10`;
        score_list.appendChild(item);
    }
    score_board.hidden = false;
}

for (let i = 0; i < 4; i++) {
    option_buttons[i].addEventListener("click", () => select_answer(i));
}

start_button.addEventListener("click", start_quiz);
restart_button.addEventListener("click", start_quiz);
menu_button.addEventListener("click", go_to_menu);
show_scores();