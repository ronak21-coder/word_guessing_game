const words = [
    { word: "apple", hint: "A fruit that keeps the doctor away" },
    { word: "javascript", hint: "The programming language of the web" },
    { word: "guitar", hint: "A musical instrument with strings" },
    { word: "tiger", hint: "National animal of India" },
    { word: "computer", hint: "An electronic device you are using now" }
];

let selectedWord = "";
let guessedLetters = [];
let wrongLetters = [];

function startGame() {
    const random = words[Math.floor(Math.random() * words.length)];
    selectedWord = random.word;
    document.getElementById("hint").textContent = random.hint;

    guessedLetters = Array(selectedWord.length).fill("_");
    wrongLetters = [];

    updateDisplay();
}

function updateDisplay() {
    document.getElementById("word-display").textContent = guessedLetters.join(" ");
    document.getElementById("wrong-letters").textContent = wrongLetters.join(", ");
}

function guessLetter() {
    const input = document.getElementById("letter-input");
    const letter = input.value.toLowerCase();
    input.value = "";

    if (!letter.match(/[a-z]/)) {
        alert("Please enter a valid letter!");
        return;
    }

    if (
        guessedLetters.includes(letter) ||
        wrongLetters.includes(letter)
    ) {
        alert("You already guessed that letter!");
        return;
    }

    let correct = false;

    for (let i = 0; i < selectedWord.length; i++) {
        if (selectedWord[i] === letter) {
            guessedLetters[i] = letter;
            correct = true;
        }
    }

    if (!correct) {
        wrongLetters.push(letter);
    }

    updateDisplay();

    if (!guessedLetters.includes("_")) {
        setTimeout(() => alert("🎉 Congratulations! You guessed the word: " + selectedWord), 200);
    }
}

startGame();
