let correctCount = 0;
let errorCount = 0;
let typingIndex = 0;
const typingGame = document.getElementById("typing-game");

updateTypingGame(); 

window.addEventListener('keydown', (e) => {
    if (e.key === "Shift" || e.key === "Enter" || e.key === "Backspace")  {
        return;
    } else if (e.key === typingGame.innerText.charAt(typingIndex)) {
        typingIndex++;
        correctCount++;
        updateCount();
        updateTypingGame();
    } else if (e.key !== typingGame.innerText.charAt(typingIndex)) {
        errorCount++;
        updateCount();
    }
});

document.getElementById('restart-button').addEventListener('click', (e) => {
    correctCount = 0;
    errorCount = 0;
    typingIndex = 0;
    updateCount();
    updateTypingGame();
    e.target.blur(); // thanks Drew
});

function updateTypingGame() { // thanks Kat for big help
    const beforeSpan = typingGame.innerText.substring(0, typingIndex);
    const inSpan = typingGame.innerText.charAt(typingIndex);
    const afterSpan = typingGame.innerText.substring(typingIndex + 1);

    typingGame.innerHTML = `${beforeSpan}<span>${inSpan}</span>${afterSpan}`
}

function updateCount() {
    document.getElementById("correct-counter").innerText = `${correctCount}`; // correct counter
    document.getElementById("error-counter").innerText = `${errorCount}`; // error counter
}