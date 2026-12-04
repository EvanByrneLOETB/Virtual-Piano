
// Select the piano keys and volume controls

const keys = document.querySelectorAll(".piano button");
const volumeSlider = document.getElementById("volume");
const volumeValue = document.getElementById("volume-value");

// Create the volume control

const pianoVolume = new Tone.Gain(0.5).toDestination();

// Load realistic grand piano sounds

const piano = new Tone.Sampler({

    urls: {
        "C4": "C4.mp3",
        "D#4": "Ds4.mp3",
        "F#4": "Fs4.mp3",
        "A4": "A4.mp3",
        "C5": "C5.mp3",
        "D#5": "Ds5.mp3",
        "F#5": "Fs5.mp3",
        "A5": "A5.mp3",
        "C6": "C6.mp3"
    },

    release: 1,

    baseUrl: "https://tonejs.github.io/audio/salamander/"

}).connect(pianoVolume);

// Update the volume

volumeSlider.addEventListener("input", function() {

    const volume = Number(volumeSlider.value);

    pianoVolume.gain.value = volume / 100;

    volumeValue.textContent = volume + "%";

});

// Function to play a piano note

async function playNote(key) {

    await Tone.start();
    await Tone.loaded();

    const frequency = Number(key.dataset.note);

    piano.triggerAttackRelease(frequency, 0.8);

    // Highlight the pressed key

    key.classList.add("active");

    setTimeout(function() {
        key.classList.remove("active");
    }, 200);

}

// Mouse controls

keys.forEach(function(key) {

    key.addEventListener("click", function() {
        playNote(key);
    });

});

// Computer keyboard controls

document.addEventListener("keydown", function(event) {

    if (event.repeat) return;

    if (event.target === volumeSlider) return;

    keys.forEach(function(key) {

        if (key.dataset.key === event.key.toLowerCase()) {
            playNote(key);
        }

    });

});
