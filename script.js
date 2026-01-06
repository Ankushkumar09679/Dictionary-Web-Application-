const wordInput = document.getElementById("wordInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

const wordEl = document.getElementById("word");
const phoneticEl = document.getElementById("phonetic");
const partOfSpeechEl = document.getElementById("partOfSpeech");
const meaningEl = document.getElementById("meaning");
const exampleEl = document.getElementById("example");
const audioBtn = document.getElementById("audioBtn");
const errorEl = document.getElementById("error");

let audio = null;

searchBtn.addEventListener("click", searchWord);

wordInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        searchWord();
    }
});

function searchWord() {
    const word = wordInput.value.trim();

    if (word === "") {
        alert("Please enter a word");
        return;
    }

    errorEl.textContent = "";
    result.style.display = "none";
    audioBtn.style.display = "none";

    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error("Word not found");
            }
            return response.json();
        })
        .then(data => {
            displayResult(data[0]);
        })
        .catch(() => {
            errorEl.textContent = "Word not found. Please try another word.";
        });
}

function displayResult(data) {
    result.style.display = "block";

    wordEl.textContent = data.word;

    phoneticEl.textContent = data.phonetic ? data.phonetic : "";

    const meaningData = data.meanings[0];
    partOfSpeechEl.textContent = meaningData.partOfSpeech;
    meaningEl.textContent = meaningData.definitions[0].definition;

    if (meaningData.definitions[0].example) {
        exampleEl.textContent = meaningData.definitions[0].example;
    } else {
        exampleEl.textContent = "Example not available";
    }

    const phonetics = data.phonetics;
    let audioSrc = "";

    for (let i = 0; i < phonetics.length; i++) {
        if (phonetics[i].audio) {
            audioSrc = phonetics[i].audio;
            break;
        }
    }

    if (audioSrc !== "") {
        audio = new Audio(audioSrc);
        audioBtn.style.display = "inline-block";

        audioBtn.onclick = function () {
            audio.play();
        };
    }
}
