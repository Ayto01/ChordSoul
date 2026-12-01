const moods = [
    "Dark",
    "Aggressive",
    "Melancholic",
    "Emotional",
    "Sad",
    "Chill",
    "Jazzy",
    "Soulful",
    "Nostalgic",
    "Dreamy",
    "Mysterious",
    "Energetic",
    "Uplifting",
    "Romantic",
    "Funky",
    "Groovy",
    "Atmospheric",
    "Cinematic",
    "Epic",
    "Motivational",
];
const progressionBpms = [
    ["rap-01", 88],
    ["rap-02", 90],
    ["rap-03", 86],
    ["rap-04", 92],
    ["rap-05", 94],
    ["rap-06", 96],
    ["rap-07", 98],
    ["rap-08", 89],
    ["rap-09", 91],
    ["rap-10", 84],
    ["rap-11", 93],
    ["rap-12", 87],
    ["rap-13", 82],
    ["rap-14", 80],
    ["rap-15", 78],
    ["rap-16", 76],
    ["rap-17", 100],
    ["rap-18", 102],
    ["rap-19", 85],
    ["rap-20", 83],
];

const bpmByProgression = new Map(progressionBpms);
const progressions = [
    // Boom Bap / Old School
    { id: "rap-01", style: "Hip Hop / Rap", key: "C Minor", bars: ["Cm7", "Fm7", "Cm7", "G7"], moods: ["Dark", "Jazzy", "Nostalgic", "Groovy"] },
    { id: "rap-02", style: "Hip Hop / Rap", key: "F Minor", bars: ["Fm7", "Dbmaj7", "Bbm7", "Eb7"], moods: ["Dark", "Soulful", "Nostalgic", "Melancholic"] },
    { id: "rap-03", style: "Hip Hop / Rap", key: "A Minor", bars: ["Am7", "Dm7", "Am7", "Em7"], moods: ["Emotional", "Chill", "Nostalgic", "Melancholic"] },
    { id: "rap-04", style: "Hip Hop / Rap", key: "D Minor", bars: ["Dm9", "Gm7", "Dm9", "A7"], moods: ["Melancholic", "Jazzy", "Mysterious", "Soulful"] },

    // Jazz Rap
    { id: "rap-05", style: "Hip Hop / Rap", key: "C Major", bars: ["Dm9", "G13", "Cmaj9", "Cmaj9"], moods: ["Jazzy", "Chill", "Soulful", "Romantic"] },
    { id: "rap-06", style: "Hip Hop / Rap", key: "F Major", bars: ["Fmaj9", "Dm9", "Gm9", "C13"], moods: ["Jazzy", "Soulful", "Dreamy", "Romantic"] },
    { id: "rap-07", style: "Hip Hop / Rap", key: "Bb Major", bars: ["Cm9", "F9", "Bbmaj7", "Gm7"], moods: ["Jazzy", "Chill", "Funky", "Groovy"] },
    { id: "rap-08", style: "Hip Hop / Rap", key: "A Minor", bars: ["Bm7b5", "E7", "Am9", "Am9"], moods: ["Jazzy", "Melancholic", "Mysterious", "Emotional"] },

    // Soulful / Neo-Soul Rap
    { id: "rap-09", style: "Hip Hop / Rap", key: "C Major", bars: ["Cmaj9", "Dm9", "Em7", "Dm9"], moods: ["Soulful", "Chill", "Dreamy", "Uplifting"] },
    { id: "rap-10", style: "Hip Hop / Rap", key: "G Minor", bars: ["Gm9", "Ebmaj9", "Cm9", "Dm7"], moods: ["Soulful", "Emotional", "Atmospheric", "Melancholic"] },
    { id: "rap-11", style: "Hip Hop / Rap", key: "Eb Major", bars: ["Ebmaj9", "Cm9", "Fm9", "Bb13"], moods: ["Soulful", "Jazzy", "Romantic", "Dreamy"] },
    { id: "rap-12", style: "Hip Hop / Rap", key: "F Minor", bars: ["Fm9", "Bbm9", "Abmaj7", "C7"], moods: ["Soulful", "Dark", "Emotional", "Atmospheric"] },

    // Dark / Underground Rap
    { id: "rap-13", style: "Hip Hop / Rap", key: "A Minor", bars: ["Am", "F", "Em", "Am"], moods: ["Dark", "Aggressive", "Mysterious", "Cinematic"] },
    { id: "rap-14", style: "Hip Hop / Rap", key: "C Minor", bars: ["Cm", "Ab", "Gm", "Cm"], moods: ["Dark", "Melancholic", "Sad", "Atmospheric"] },
    { id: "rap-15", style: "Hip Hop / Rap", key: "D Minor", bars: ["Dm", "C", "Bb", "A"], moods: ["Dark", "Aggressive", "Cinematic", "Epic"] },
    { id: "rap-16", style: "Hip Hop / Rap", key: "F# Minor", bars: ["F#madd9", "Dmaj7", "Bm7", "C#7"], moods: ["Dark", "Mysterious", "Atmospheric", "Cinematic"] },

    // West Coast / Funky Rap
    { id: "rap-17", style: "Hip Hop / Rap", key: "D Minor", bars: ["Dm7", "G9", "Dm7", "G9"], moods: ["Chill", "Jazzy", "Funky", "Groovy", "Energetic"] },
    { id: "rap-18", style: "Hip Hop / Rap", key: "E Minor", bars: ["Em7", "A9", "Em7", "A9"], moods: ["Soulful", "Chill", "Funky", "Groovy", "Energetic"] },

    // Melodic / Emotional Rap
    { id: "rap-19", style: "Hip Hop / Rap", key: "A Minor", bars: ["Am", "C", "F", "G"], moods: ["Emotional", "Sad", "Melancholic", "Cinematic", "Motivational"] },
    { id: "rap-20", style: "Hip Hop / Rap", key: "E Minor", bars: ["Em7", "Cmaj7", "D", "Bm7"], moods: ["Melancholic", "Sad", "Emotional", "Dreamy", "Atmospheric"] },
];

const voicings = {
    Am7: ["A3", "C4", "E4", "G4"],
    Fmaj7: ["F3", "A3", "C4", "E4"],
    Cmaj7: ["C3", "G3", "B3", "E4"],
    G7: ["G3", "B3", "D4", "F4"],
    Dm7: ["D3", "F3", "A3", "C4"],
    Bbmaj7: ["Bb3", "D4", "F4", "A4"],
    C: ["C3", "G3", "E4"],
    Cm7: ["C3", "G3", "Bb3", "Eb4"],
    Fm7: ["F3", "Ab3", "C4", "Eb4"],
    Abmaj7: ["Ab3", "C4", "Eb4", "G4"],
    Gm7: ["G3", "Bb3", "D4", "F4"],
    Dbmaj7: ["Db3", "Ab3", "C4", "F4"],
    Eb7: ["Eb3", "Bb3", "Db4", "G4"],
    Em: ["E3", "G3", "B3"],
    G: ["G3", "B3", "D4"],
    D: ["D3", "A3", "F#4"],
    Bm7: ["B3", "D4", "F#4", "A4"],
    Gm9: ["G3", "Bb3", "D4", "F4", "A4"],
    Ebmaj7: ["Eb3", "Bb3", "D4", "G4"],
    Am9: ["A3", "C4", "E4", "G4", "B4"],
    Dm9: ["D3", "F3", "A3", "C4", "E4"],
    // The voicing uses the third, minor seventh, ninth and thirteenth, without the fifth or eleventh.
    G13: ["G3", "B3", "F4", "A4", "E5"],
    "F#m7": ["F#3", "A3", "C#4", "E4"],
    Dmaj7: ["D3", "A3", "C#4", "F#4"],
    "C#m7": ["C#3", "G#3", "B3", "E4"],
    C7: ["C3", "E3", "G3", "Bb3"],
    Cm9: ["C3", "Eb3", "G3", "Bb3", "D4"],
    Bb7: ["Bb3", "D4", "F4", "Ab4"],
    D7: ["D3", "F#3", "A3", "C4"],
    Em7: ["E3", "G3", "B3", "D4"],
    B7: ["B3", "D#4", "F#4", "A4"],
    Gmaj7: ["G3", "B3", "D4", "F#4"],
    A7: ["A3", "C#4", "E4", "G4"],
    "F#m9": ["F#3", "A3", "C#4", "E4", "G#4"],
    "C#7": ["C#3", "F3", "G#3", "B3"],
    Cmaj9: ["C3", "E3", "G3", "B3", "D4"],
    Bbmaj9: ["Bb3", "D4", "F4", "A4", "C5"],
    F7: ["F3", "A3", "C4", "Eb4"],
    Bb13: ["Bb2", "D3", "Ab3", "C4", "G4"],
    Fm9: ["F3", "Ab3", "C4", "Eb4", "G4"],
    Bbm7: ["Bb3", "Db4", "F4", "Ab4"],
    Dbmaj9: ["Db3", "F3", "Ab3", "C4", "Eb4"],
    Em9: ["E3", "G3", "B3", "D4", "F#4"],
    C9: ["C3", "E3", "G3", "Bb3", "D4"],
    Am7: ["A3", "C4", "E4", "G4"],
    Fmaj9: ["F3", "A3", "C4", "E4", "G4"],
    C13: ["C3", "E3", "Bb3", "D4", "A4"],
    F9: ["F3", "A3", "C4", "Eb4", "G4"],
    Bm7b5: ["B3", "D4", "F4", "A4"],
    E7: ["E3", "G#3", "B3", "D4"],
    Ebmaj9: ["Eb3", "G3", "Bb3", "D4", "F4"],
    Bbm9: ["Bb3", "Db4", "F4", "Ab4", "C5"],
    Am: ["A3", "C4", "E4"],
    F: ["F3", "A3", "C4"],
    Cm: ["C3", "Eb3", "G3"],
    Ab: ["Ab3", "C4", "Eb4"],
    Gm: ["G3", "Bb3", "D4"],
    Dm: ["D3", "F3", "A3"],
    Bb: ["Bb3", "D4", "F4"],
    A: ["A3", "C#4", "E4"],
    "F#madd9": ["F#3", "A3", "C#4", "G#4"],
    G9: ["G3", "B3", "D4", "F4", "A4"],
    A9: ["A3", "C#4", "E4", "G4", "B4"],
};
const initialPlayingStyles = [
    { id: "sustained", name: "Sustained" },
    { id: "stabs", name: "Stabs" },
    { id: "offbeat", name: "Offbeat" },
    { id: "arpeggio", name: "Arpeggio" },
    { id: "rhythmic", name: "Rhythmic" },
    { id: "broken-chords", name: "Broken Chords" },
];

const fourOnTheFloor = {
    kick: [1, 5, 9, 13],
    clap: [5, 13],
    snare: [5, 13],
    "open-hat": [3, 7, 11, 15],
    "closed-hat": [1, 3, 5, 7, 9, 11, 13, 15],
    shaker: [1, 3, 5, 7, 9, 11, 13, 15],
};

// Drum steps are one-based. Chord and bass event tuples use a zero-based step and a length in sixteenths.
const genrePresets = {
    "Hip Hop / Rap": {
        bpm: 90,
        instrument: "rhodes",
        playingStyle: "broken-chords",
        drums: {
            kick: [1, 7, 9, 12],
            clap: [5, 13],
            snare: [5, 13],
            "open-hat": [7, 15],
            "closed-hat": [1, 3, 5, 7, 9, 11, 13, 15],
            shaker: [2, 4, 6, 8, 10, 12, 14, 16],
        },
        bass: [[0, 3, "root"], [6, 1.5, "fifth"], [8, 2.5, "root"], [12, 2.5, "octave"]],
    },
    "Deep House": {
        bpm: 122,
        instrument: "rhodes",
        playingStyle: "offbeat",

        drums: {
            kick: [1, 5, 9, 13],
            clap: [5, 13],
            snare: [5, 13],
            "open-hat": [3, 7, 11, 15],
            "closed-hat": [1, 4, 7, 9, 12, 15],
            shaker: [2, 4, 6, 8, 10, 12, 14, 16],
        },

        bass: [
            [0, 1.75, "root"],
            [3, 1.50, "root"],
            [6, 1.50, "octave"],
            [8, 1.75, "root"],
            [11, 1.50, "root"],
            [14, 1.50, "fifth"],
        ],
    },
    "Melodic House": {
        bpm: 123, instrument: "upright-piano", playingStyle: "arpeggio",
        drums: { ...fourOnTheFloor, "open-hat": [7, 15], "closed-hat": [3, 7, 11, 15], shaker: [1, 4, 5, 8, 9, 12, 13, 16] },
        bass: [[0, 7.5, "root"], [8, 4, "root"], [12, 3.5, "fifth"]],
    },
    "Classic House": {
        bpm: 125, instrument: "m1-house-piano", playingStyle: "stabs",
        drums: { ...fourOnTheFloor },
        bass: [[0, 1.75, "root"], [2, 1.25, "octave"], [6, 1.25, "root"], [8, 1.75, "root"], [10, 1.25, "octave"], [14, 1.25, "fifth"]],
    },
    "Tech House": {
        bpm: 128, instrument: "korg-m1-organ", playingStyle: "rhythmic",
        drums: { ...fourOnTheFloor, snare: [5, 12, 13], "closed-hat": [1, 4, 6, 9, 12, 14, 16], shaker: [2, 4, 5, 8, 10, 12, 13, 16] },
        bass: [[1, 1.25, "root"], [3, 1, "root"], [6, 1.5, "root"], [8, 1.25, "octave"], [10, 1.25, "root"], [13, 1.25, "root"], [15, 0.75, "fifth"]],
    },
    "Progressive House": {
        bpm: 126, instrument: "soft-piano", playingStyle: "sustained",
        drums: { ...fourOnTheFloor, "closed-hat": [3, 7, 10, 11, 15, 16], shaker: [1, 3, 5, 8, 9, 11, 13, 16] },
        bass: [[0, 3.5, "root"], [4, 3.5, "root"], [8, 3.5, "root"], [12, 3.5, "fifth"]],
    },
    "Afro House": {
        bpm: 122, instrument: "felt-piano", playingStyle: "broken-chords",
        drums: { ...fourOnTheFloor, clap: [5, 12, 13], snare: [4, 11, 15], "open-hat": [3, 11, 15], "closed-hat": [2, 4, 6, 9, 11, 14, 16], shaker: [1, 4, 6, 7, 9, 12, 14, 15] },
        bass: [[0, 2.5, "root"], [3, 1.5, "root"], [6, 1.25, "fifth"], [8, 2.5, "root"], [11, 1.5, "root"], [14, 1.25, "octave"]],
    },
    "Tropical House": {
        bpm: 113, instrument: "fm-electric-piano", playingStyle: "offbeat",
        drums: { ...fourOnTheFloor, "open-hat": [7, 15], "closed-hat": [3, 7, 11, 15], shaker: [2, 4, 6, 7, 10, 12, 14, 15] },
        bass: [[0, 3, "root"], [4, 2, "fifth"], [8, 3, "root"], [12, 2, "fifth"]],
    },
    "Soulful House": {
        bpm: 119, instrument: "hammond-organ", playingStyle: "broken-chords",
        drums: { ...fourOnTheFloor, snare: [5, 10, 13], "closed-hat": [1, 3, 6, 7, 9, 11, 14, 15], shaker: [2, 4, 7, 8, 10, 12, 15, 16] },
        bass: [[0, 3, "root"], [4, 2, "fifth"], [7, 0.75, "octave"], [8, 3, "root"], [12, 2, "fifth"], [15, 0.75, "octave"]],
    },
    "Piano House": {
        bpm: 126, instrument: "grand-piano", playingStyle: "stabs",
        drums: { ...fourOnTheFloor, "closed-hat": [1, 3, 7, 9, 11, 15, 16], shaker: [1, 3, 6, 8, 9, 11, 14, 16] },
        bass: [[0, 1.75, "root"], [2, 1.5, "octave"], [4, 2.5, "root"], [8, 1.75, "root"], [10, 1.5, "octave"], [12, 2.5, "fifth"]],
    },
    "Dark House": {
        bpm: 127, instrument: "dark-piano", playingStyle: "rhythmic",
        drums: { ...fourOnTheFloor, clap: [13], "open-hat": [7, 11, 15], "closed-hat": [2, 4, 7, 10, 12, 15, 16], shaker: [1, 4, 6, 8, 9, 12, 14, 16] },
        bass: [[0, 3.5, "root"], [4, 2, "root"], [7, 0.75, "fifth"], [8, 3.5, "root"], [12, 2, "root"], [15, 0.75, "octave"]],
    },
};

const blockChordRhythms = {
    sustained: [[0, 16]],
    stabs: [[0, 1.5], [4, 1.5], [8, 1.5], [12, 1.5]],
    offbeat: [[2, 1.5], [6, 1.5], [10, 1.5], [14, 1.5]],
    rhythmic: [[0, 2], [3, 1.25], [6, 1.5], [8, 2], [11, 1.25], [14, 1.5]],
};

function getChordEvents(playingStyleId, notes) {
    if (notes.length === 0) return [];

    if (playingStyleId === "arpeggio") {
        const pattern = [...notes, ...notes.slice(1, -1).reverse()];
        const spacing = notes.length > 8 ? 1 : 2;
        const cycles = 16 / spacing;
        return Array.from({ length: cycles }, (_, index) => (
            { step: index * spacing, length: spacing * 0.75, notes: [pattern[index % pattern.length]] }
        ));
    }

    if (playingStyleId === "broken-chords") {
        const split = Math.ceil(notes.length / 2);
        const low = notes.slice(0, split);
        const high = notes.slice(split);
        return [
            { step: 0, length: 3.5, notes: low },
            { step: 4, length: 3, notes: high.length ? high : low },
            { step: 8, length: 3.5, notes: low },
            { step: 12, length: 3, notes },
        ];
    }

    const rhythm = blockChordRhythms[playingStyleId] ?? blockChordRhythms.sustained;
    return rhythm.map(([step, length]) => ({ step, length, notes }));
}

const bassRootPitches = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const bassAccidentals = { "#": 1, "♯": 1, b: -1, "♭": -1 };

function getBassEvents(genre, chordSymbol) {
    const chord = /^([A-G])([#b♯♭]?)(.*)$/.exec(chordSymbol);
    if (!chord) return [];

    const [, rootLetter, accidental, quality] = chord;
    const rootPitch = bassRootPitches[rootLetter] + (bassAccidentals[accidental] ?? 0);
    const root = 31 + ((rootPitch - 7 + 12) % 12);
    let fifthInterval = 7;
    if (/^(dim|°|ø|m7b5)/.test(quality)) fifthInterval = 6;
    if (/^(aug|\+)/.test(quality)) fifthInterval = 8;
    const pitches = { root, octave: root + 12, fifth: root + fifthInterval };
    const pattern = (genrePresets[genre] ?? genrePresets["Deep House"]).bass;

    return pattern.map(([step, length, pitch]) => ({ step, length, midi: pitches[pitch] }));
}
const houseHarmonies = {
    "Hip Hop / Rap": {
        major: [[1, 4, 0, 0], [0, 1, 2, 1], [0, 5, 1, 4], [1, 4, 5, 3]],
        minor: [[0, 3, 5, 4], [0, 3, 0, 4], [0, 5, 6, 0], [0, 2, 5, 3]],
        tones: [4, 5, 4, 4],
    },
    "Deep House": {
        major: [[0, 5, 1, 4], [0, 3, 2, 5], [0, 2, 1, 3], [5, 3, 0, 1]],
        minor: [[0, 5, 2, 4], [0, 3, 5, 6], [0, 2, 6, 3], [5, 3, 0, 6]],
        tones: [5, 4, 4, 4],
    },
    "Melodic House": {
        major: [[0, 4, 5, 3], [5, 3, 0, 4], [0, 5, 3, 4], [3, 4, 2, 5]],
        minor: [[0, 5, 2, 6], [0, 2, 5, 6], [0, 6, 3, 5], [5, 2, 6, 0]],
        tones: [4, 4, 4, 3],
    },
    "Classic House": {
        major: [[0, 3, 1, 4], [0, 5, 3, 4], [1, 4, 0, 3], [3, 4, 0, 5]],
        minor: [[0, 3, 6, 2], [0, 5, 3, 4], [3, 6, 2, 0], [0, 6, 5, 3]],
        tones: [4, 4, 3, 4],
    },
    "Tech House": {
        major: [[0, 0, 3, 5], [5, 5, 1, 3], [1, 1, 3, 0], [0, 0, 5, 4]],
        minor: [[0, 0, 5, 6], [0, 0, 3, 5], [3, 3, 0, 6], [0, 0, 6, 4]],
        tones: [4, 4, 3, 4],
    },
    "Progressive House": {
        major: [[0, 4, 5, 3], [5, 4, 3, 0], [0, 2, 3, 4], [3, 0, 5, 4]],
        minor: [[0, 5, 2, 6], [0, 2, 3, 5], [5, 6, 0, 2], [0, 3, 5, 6]],
        tones: [3, 4, 3, 3],
    },
    "Afro House": {
        major: [[0, 3, 5, 1], [5, 1, 3, 4], [0, 2, 3, 5], [1, 3, 0, 4]],
        minor: [[0, 5, 3, 4], [0, 6, 3, 5], [3, 0, 5, 6], [0, 2, 3, 6]],
        tones: [5, 4, 4, 3],
    },
    "Tropical House": {
        major: [[0, 4, 5, 3], [3, 0, 4, 5], [0, 5, 1, 4], [5, 3, 0, 4]],
        minor: [[0, 5, 2, 6], [2, 6, 0, 5], [0, 3, 2, 6], [5, 2, 6, 0]],
        tones: [4, 3, 3, 3],
    },
    "Soulful House": {
        major: [[0, 5, 1, 4], [1, 4, 0, 5], [3, 2, 1, 4], [5, 3, 1, 4]],
        minor: [[0, 3, 6, 2], [0, 5, 3, 4], [3, 6, 2, 5], [5, 3, 4, 0]],
        tones: [5, 5, 5, 5],
    },
    "Piano House": {
        major: [[0, 2, 5, 3], [0, 3, 1, 4], [5, 1, 3, 4], [3, 4, 2, 5]],
        minor: [[0, 2, 3, 5], [0, 3, 5, 6], [5, 2, 3, 4], [3, 6, 2, 0]],
        tones: [4, 4, 4, 4],
    },
    "Dark House": {
        major: [[5, 2, 3, 1], [5, 3, 1, 6], [2, 5, 3, 0], [1, 5, 2, 3]],
        minor: [[0, 5, 3, 4], [0, 3, 1, 4], [0, 6, 5, 3], [3, 0, 4, 5]],
        tones: [4, 4, 4, 4],
    },
};

function randomProgression(genre, key, currentBars) {
    const [, tonic, mode] = /^([A-G][#b]?) (Major|Minor)$/.exec(key);
    const scale = mode === "Major" ? [0, 2, 4, 5, 7, 9, 11] : [0, 2, 3, 5, 7, 8, 10];
    const harmony = houseHarmonies[genre] ?? houseHarmonies["Deep House"];
    const forms = mode === "Major" ? harmony.major : harmony.minor;
    const tonicPitch = noteNumber(`${tonic}3`);
    const letters = "CDEFGAB";
    const tonicLetter = letters.indexOf(tonic[0]);
    const preferFlats = tonic.endsWith("b");
    const scalePitch = (degree) => scale[degree % 7] + 12 * Math.floor(degree / 7);

    const candidates = forms.map((form) => {
        const bars = [];
        const voicings = {};

        for (const [barIndex, degree] of form.entries()) {
            const rootOffset = scalePitch(degree);
            const root = 48 + (tonicPitch + rootOffset) % 12;
            const intervals = [0, 2, 4, 6, 8].map((offset) => scalePitch(degree + offset) - rootOffset);
            const canUseNinth = intervals[2] === 7 && intervals[4] === 14;
            const count = Math.min(harmony.tones[barIndex], canUseNinth ? 5 : 4);
            const notes = intervals.slice(0, count).map((interval, index) => {
                const letter = letters[(tonicLetter + degree + index * 2) % 7];
                return spellProgressionPitch(root + interval, letter, preferFlats);
            });
            const symbol = notes[0].replace(/-?\d+$/, "") + progressionChordSuffix(intervals, count);
            bars.push(symbol);
            voicings[symbol] = notes;
        }

        return { bars, voicings };
    });

    const available = candidates.filter(({ bars }) => bars.some((chord, index) => chord !== currentBars[index]));
    return available[Math.floor(Math.random() * available.length)];
}

function spellProgressionPitch(pitch, letter, preferFlats) {
    const natural = noteNumber(`${letter}3`);
    const accidental = ((pitch - natural + 18) % 12) - 6;
    if (Math.abs(accidental) <= 1) {
        const sign = accidental === -1 ? "b" : accidental === 1 ? "#" : "";
        return `${letter}${sign}${3 + (pitch - natural - accidental) / 12}`;
    }

    // The playback engine uses one accidental per pitch. Spell double accidentals enharmonically.
    const names = preferFlats
        ? ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"]
        : ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    return `${names[pitch % 12]}${Math.floor(pitch / 12) - 1}`;
}

function progressionChordSuffix(intervals, count) {
    const [, third, fifth, seventh] = intervals;
    if (fifth === 6) return count === 3 ? "dim" : "m7b5";
    if (count === 3) return third === 3 ? "m" : "";
    const extension = count === 5 ? "9" : "7";
    if (third === 3) return `m${extension}`;
    return seventh === 11 ? `maj${extension}` : extension;
}

function makeProgressionMidi(progression, { bpm, semitones, playingStyle, notesForChord }) {
    const ticksPerQuarter = 480;
    const ticksPerStep = ticksPerQuarter / 4;
    const ticksPerBar = ticksPerQuarter * 4;
    const endTick = progression.bars.length * ticksPerBar;
    const tempo = Math.round(60_000_000 / bpm);
    const track = [
        0, 0xff, 0x51, 3, (tempo >>> 16) & 255, (tempo >>> 8) & 255, tempo & 255,
        0, 0xff, 0x58, 4, 4, 2, 24, 8,
    ];
    const events = [];

    for (const [barIndex, chord] of progression.bars.entries()) {
        const notes = notesForChord(chord);
        for (const { step, length, notes: playedNotes } of getChordEvents(playingStyle, notes)) {
            const start = barIndex * ticksPerBar + Math.round(step * ticksPerStep);
            const end = Math.min(endTick, start + Math.max(1, Math.round(length * ticksPerStep)));
            for (const note of playedNotes) {
                const pitch = noteNumber(note) + semitones;
                events.push({ tick: start, status: 0x90, pitch, velocity: 96 });
                events.push({ tick: end, status: 0x80, pitch, velocity: 0 });
            }
        }
    }

    events.sort((a, b) => a.tick - b.tick || a.status - b.status || a.pitch - b.pitch);
    let lastTick = 0;
    for (const { tick, status, pitch, velocity } of events) {
        track.push(...midiDelta(tick - lastTick), status, pitch, velocity);
        lastTick = tick;
    }
    track.push(...midiDelta(endTick - lastTick), 0xff, 0x2f, 0);

    const header = [
        0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, ticksPerQuarter >>> 8, ticksPerQuarter & 255,
        0x4d, 0x54, 0x72, 0x6b, (track.length >>> 24) & 255, (track.length >>> 16) & 255,
        (track.length >>> 8) & 255, track.length & 255,
    ];
    return Uint8Array.from([...header, ...track]);
}

function midiDelta(ticks) {
    const bytes = [ticks & 0x7f];
    while (ticks > 0x7f) {
        ticks >>>= 7;
        bytes.unshift((ticks & 0x7f) | 0x80);
    }
    return bytes;
}
const instruments = [
    { id: "grand-piano", name: "Grand Piano", group: "Acoustic Pianos" },
    { id: "dark-piano", name: "Dark Piano", group: "Acoustic Pianos" },
    { id: "upright-piano", name: "Upright Piano", group: "Acoustic Pianos" },
    { id: "soft-piano", name: "Soft Piano", group: "Acoustic Pianos" },
    { id: "felt-piano", name: "Felt Piano", group: "Acoustic Pianos" },
    { id: "m1-house-piano", name: "M1 House Piano", group: "Electric and Digital Pianos" },
    { id: "rhodes", name: "Rhodes Electric Piano", group: "Electric and Digital Pianos" },
    { id: "wurlitzer", name: "Wurlitzer", group: "Electric and Digital Pianos" },
    { id: "fm-electric-piano", name: "FM Electric Piano", group: "Electric and Digital Pianos" },
    { id: "korg-m1-organ", name: "Korg M1 Organ", group: "Organs" },
    { id: "hammond-organ", name: "Hammond Organ", group: "Organs" },
];

const instrumentSampleUrls = {
    A2: "A2.mp3", C3: "C3.mp3", "D#3": "Ds3.mp3", "F#3": "Fs3.mp3",
    A3: "A3.mp3", C4: "C4.mp3", "D#4": "Ds4.mp3", "F#4": "Fs4.mp3",
    A4: "A4.mp3", C5: "C5.mp3", "D#5": "Ds5.mp3",
};

// These profiles color the same acoustic grand recordings with different filters and envelopes.
const acousticProfiles = {
    "grand-piano": { attack: 0, release: 0.22, volume: -13 },
    "dark-piano": { attack: 0.008, release: 0.44, volume: -13, lowpass: 1180 },
    "upright-piano": { attack: 0.002, release: 0.13, volume: -11, lowpass: 4800, highpass: 145 },
    "soft-piano": { attack: 0.038, release: 0.47, volume: -16, lowpass: 2700 },
    "felt-piano": { attack: 0.022, release: 0.28, volume: -17, lowpass: 1580, highpass: 90, rolloff: -24 },
};

// Original synthesizer patches inspired by each instrument's sound character.
const modeledProfiles = {
    "m1-house-piano": {
        lowpass: 7200, highpass: 135, volume: -22,
        fm: {
            harmonicity: 2.5, modulationIndex: 3.9,
            oscillator: { type: "triangle" }, modulation: { type: "sine" },
            envelope: { attack: 0.003, decay: 0.31, sustain: 0.12, release: 0.15 },
            modulationEnvelope: { attack: 0.001, decay: 0.14, sustain: 0.07, release: 0.1 },
        },
    },
    rhodes: {
        lowpass: 3900, volume: -20,
        fm: {
            harmonicity: 2, modulationIndex: 1.8,
            oscillator: { type: "sine" }, modulation: { type: "sine" },
            envelope: { attack: 0.012, decay: 0.8, sustain: 0.22, release: 0.39 },
            modulationEnvelope: { attack: 0.004, decay: 0.36, sustain: 0.05, release: 0.2 },
        },
    },
    wurlitzer: {
        lowpass: 5100, highpass: 75, volume: -23,
        fm: {
            harmonicity: 1, modulationIndex: 2.8,
            oscillator: { type: "triangle" }, modulation: { type: "triangle" },
            envelope: { attack: 0.004, decay: 0.55, sustain: 0.27, release: 0.19 },
            modulationEnvelope: { attack: 0.002, decay: 0.23, sustain: 0.18, release: 0.15 },
        },
    },
    "fm-electric-piano": {
        lowpass: 8000, volume: -22,
        fm: {
            harmonicity: 3.5, modulationIndex: 3.1,
            oscillator: { type: "sine" }, modulation: { type: "sine" },
            envelope: { attack: 0.008, decay: 0.91, sustain: 0.32, release: 0.45 },
            modulationEnvelope: { attack: 0.002, decay: 0.5, sustain: 0.15, release: 0.27 },
        },
    },
    "korg-m1-organ": {
        lowpass: 5700, volume: -23,
        additive: {
            oscillator: { type: "custom", partials: [1, 0.5, 0.18, 0.58, 0.13, 0.07] },
            envelope: { attack: 0.005, decay: 0.15, sustain: 0.64, release: 0.13 },
        },
    },
    "hammond-organ": {
        lowpass: 3200, volume: -22, tremolo: { frequency: 4.6, depth: 0.25 },
        additive: {
            oscillator: { type: "custom", partials: [1, 0.66, 0.47, 0.3, 0.19, 0.2, 0.08, 0.12] },
            envelope: { attack: 0.022, decay: 0.13, sustain: 0.88, release: 0.3 },
        },
    },
};

const mainPeak = -9;
const bassPeak = -15;
const ceiling = -1;
const auditionVelocity = 0.75;
const referenceChords = [
    ["C3", "G3", "B3", "E4"],
    ["F3", "A3", "C4", "E4"],
    ["D4", "F4", "A4", "C5", "E5"],
];

const roomProfiles = {
    piano: { duration: 1.65, preDelay: 0.022, smoothing: 0.48, decay: 4, level: 0.62 },
    synth: { duration: 2.25, preDelay: 0.032, smoothing: 0.55, decay: 4, level: 0.55 },
    organ: { duration: 1.25, preDelay: 0.014, smoothing: 0.65, decay: 4, level: 0.52 },
};

const defaultHouseMix = { drums: -0.5, bass: 0, bassHarmonics: [1, 0.1, 0.04] };
const houseMixProfiles = {
    "Deep House": { drums: -0.7, bass: 0, bassHarmonics: [1, 0.09, 0.05] },
    "Melodic House": { drums: -1.2, bass: -0.4, bassHarmonics: [1, 0.18, 0.05] },
    "Classic House": { drums: 0, bass: -0.2, bassHarmonics: [1, 0.16, 0.12] },
    "Tech House": { drums: 0, bass: 0, bassHarmonics: [1, 0.23, 0.08] },
    "Progressive House": { drums: -0.7, bass: -0.3, bassHarmonics: [1, 0.12, 0.09] },
    "Afro House": { drums: 0, bass: -0.6, bassHarmonics: [1, 0.16, 0.06] },
    "Tropical House": { drums: -0.9, bass: -0.4, bassHarmonics: [1, 0.08, 0.07] },
    "Soulful House": { drums: -1.0, bass: -0.2, bassHarmonics: [1, 0.12, 0.13] },
    "Piano House": { drums: -0.6, bass: -0.5, bassHarmonics: [1, 0.14, 0.08] },
    "Dark House": { drums: -0.3, bass: 0, bassHarmonics: [1, 0.07, 0.04] },
};

function createInstrumentAudio() {
    const instrumentCache = new Map();
    const bassWaves = new Map();
    const bassVoices = new Set();
    let pianoBuffers;
    let mixer;
    let volume = 1;
    let reverbEnabled = true;
    let reverbAmount = 0.5;
    let instrumentFamily = "piano";
    let houseMix = defaultHouseMix;

    function loadPianoBuffers() {
        if (!pianoBuffers) {
            pianoBuffers = Promise.all(Object.entries(instrumentSampleUrls).map(async ([note, file]) => {
                const buffer = await Tone.ToneAudioBuffer.load(`https://tonejs.github.io/audio/salamander/${file}`);
                return [note, buffer];
            })).then(Object.fromEntries).catch((error) => {
                pianoBuffers = undefined;
                throw error;
            });
        }
        return pianoBuffers;
    }

    function getMixer() {
        if (!mixer) {
            const maximum = Tone.dbToGain(ceiling);
            const ceilingGuard = new Tone.WaveShaper((sample) => (
                Math.max(-maximum, Math.min(maximum, sample))
            ), 4096).toDestination();
            const limiter = new Tone.Limiter(ceiling).connect(ceilingGuard);
            const master = new Tone.Gain(volume).connect(limiter);
            const chords = new Tone.Gain(1).connect(master);
            const drums = new Tone.Gain(Tone.dbToGain(houseMix.drums)).connect(master);
            const bass = new Tone.Gain(Tone.dbToGain(houseMix.bass)).connect(master);
            const duck = new Tone.Gain(1);
            duck.chain(new Tone.Filter({ type: "highpass", frequency: 17, Q: 0.7 }), bass);
            const wet = new Tone.Gain(reverbEnabled ? reverbAmount : 0).connect(master);
            mixer = { chords, drums, bass, duck, wet, master, roomSends: new Map() };
            selectRoom(0);
        }
        return mixer;
    }

    function selectRoom(rampTime) {
        if (!mixer) return;
        if (!mixer.roomSends.has(instrumentFamily)) {
            const preset = roomProfiles[instrumentFamily];
            const send = new Tone.Gain(rampTime ? 0 : preset.level);
            const room = new Tone.Convolver(makeRoomImpulse(preset));
            mixer.chords.chain(send, room, mixer.wet);
            mixer.roomSends.set(instrumentFamily, send);
        }
        for (const [family, send] of mixer.roomSends) {
            send.gain.rampTo(family === instrumentFamily ? roomProfiles[family].level : 0, rampTime);
        }
    }

    function setReverb(enabled, amount) {
        reverbEnabled = Boolean(enabled);
        reverbAmount = Math.min(1, Math.max(0, Number(amount) || 0));
        mixer?.wet.gain.rampTo(reverbEnabled ? reverbAmount : 0, 0.05);
    }

    function setInstrumentFamily(id) {
        const family = acousticProfiles[id] ? "piano" : modeledProfiles[id]?.additive ? "organ" : "synth";
        if (family === instrumentFamily) return;
        instrumentFamily = family;
        selectRoom(0.07);
    }

    async function buildInstrument(id) {
        const profile = acousticProfiles[id] ?? modeledProfiles[id];
        if (!profile) throw new RangeError(`Unknown instrument: ${id}`);
        const samples = acousticProfiles[id] ? await loadPianoBuffers() : undefined;
        const context = Tone.getContext();
        const level = await measurePreset(profile, samples, context.sampleRate);
        const instrument = connectPreset(profile, samples, context, getMixer().chords);
        instrument.volume.value = level;
        return instrument;
    }

    function connectPreset(profile, samples, context, output, filters) {
        let instrument;
        if (samples) {
            instrument = new Tone.Sampler({ urls: samples, attack: profile.attack, release: profile.release, context });
        } else {
            const [voice, options] = profile.fm ? [Tone.FMSynth, profile.fm] : [Tone.Synth, profile.additive];
            instrument = new Tone.PolySynth({ voice, options, context });
        }

        instrument.volume.value = profile.volume;
        let signal = instrument;
        const highpass = new Tone.Filter({ frequency: profile.highpass ?? 51, type: "highpass", Q: 0.7, context });
        signal.connect(highpass);
        signal = highpass;
        filters?.push(highpass);
        if (profile.lowpass) {
            const lowpass = new Tone.Filter({
                frequency: profile.lowpass, type: "lowpass", Q: 0.65, rolloff: profile.rolloff ?? -12, context,
            });
            signal.connect(lowpass);
            signal = lowpass;
            filters?.push(lowpass);
        }
        if (profile.tremolo) {
            const tremolo = new Tone.Tremolo({ ...profile.tremolo, context }).start(0);
            signal.connect(tremolo);
            signal = tremolo;
            filters?.push(tremolo);
        }
        signal.connect(output);
        return instrument;
    }

    async function measurePreset(profile, samples, sampleRate) {
        let context;
        let instrument;
        const filters = [];
        try {
            // Isolate calibration from the real-time transport, including during instrument changes.
            context = new Tone.OfflineContext(2, 2.52, sampleRate);
            instrument = connectPreset(profile, samples, context, context.destination, filters);
            referenceChords.forEach((notes, index) => (
                instrument.triggerAttackRelease(notes, 0.48, 0.018 + index * 0.84, auditionVelocity)
            ));
            const rendered = await context.render();
            const { peak, rms } = scanBuffer(rendered);
            if (!(peak > 0) || !(rms > 0)) return profile.volume;

            // Preserve the peak target and soften very dense voices to keep transitions even.
            const peakTrim = Math.max(-24, Math.min(24, mainPeak - Tone.gainToDb(peak)));
            const crest = Tone.gainToDb(peak / rms);
            const densityTrim = Math.max(-1.8, Math.min(0, (crest - 11) * 0.28));
            return profile.volume + peakTrim + densityTrim;
        } catch {
            // Use the pre-calibration voice level when offline rendering is unavailable.
            return profile.volume;
        } finally {
            instrument?.dispose();
            for (const filter of filters) filter.dispose();
            context?.dispose();
        }
    }

    function getInstrument(id) {
        if (!instrumentCache.has(id)) {
            const pending = buildInstrument(id).catch((error) => {
                instrumentCache.delete(id);
                throw error;
            });
            instrumentCache.set(id, pending);
        }
        return instrumentCache.get(id);
    }

    function setVolume(amount) {
        volume = Math.min(1, Math.max(0, Number(amount) || 0));
        mixer?.master.gain.rampTo(volume, 0.025);
    }

    function setGenreMix(style) {
        houseMix = houseMixProfiles[style] ?? defaultHouseMix;
        mixer?.drums.gain.rampTo(Tone.dbToGain(houseMix.drums), 0.05);
        mixer?.bass.gain.rampTo(Tone.dbToGain(houseMix.bass), 0.05);
    }

    function playBass(note, time, duration) {
        const context = Tone.getContext();
        const startsAt = Math.max(time, context.immediate());
        let length = duration ?? Infinity;
        if (typeof length !== "number") length = Tone.Time(length).toSeconds();
        const frequency = typeof note === "number" ? 440 * 2 ** ((note - 69) / 12) : Tone.Frequency(note).toFrequency();
        const attack = Math.min(0.016, length * 0.3);
        const release = Math.min(0.075, length * 0.4);
        const endsAt = startsAt + length + release;

        releaseBassVoices(startsAt);
        if (!bassWaves.has(houseMix)) bassWaves.set(houseMix, makeBassWave(context, houseMix.bassHarmonics));
        const wave = bassWaves.get(houseMix);
        const gate = new Tone.Gain(0).connect(getMixer().duck);
        const source = context.createBufferSource();
        source.buffer = wave;
        source.loop = true;
        source.playbackRate.value = frequency * wave.length / wave.sampleRate;
        Tone.connect(source, gate);

        gate.gain.setValueAtTime(0, startsAt);
        gate.gain.linearRampToValueAtTime(1, startsAt + attack);
        const voice = { source, gate, startsAt, endsAt };
        bassVoices.add(voice);
        source.onended = () => {
            bassVoices.delete(voice);
            source.disconnect();
            gate.dispose();
        };
        source.start(startsAt);
        if (Number.isFinite(length)) {
            gate.gain.setValueAtTime(1, startsAt + length);
            gate.gain.linearRampToValueAtTime(0, endsAt);
            source.stop(endsAt);
        }
    }

    function duckBass(time) {
        const gain = getMixer().duck.gain;
        gain.cancelAndHoldAtTime(time);
        gain.linearRampToValueAtTime(0.78, time + 0.012);
        gain.linearRampToValueAtTime(1, time + 0.165);
    }

    function releaseBassVoices(at) {
        for (const voice of bassVoices) {
            if (at >= voice.endsAt) continue;
            voice.gate.gain.cancelAndHoldAtTime(at);
            voice.endsAt = at <= voice.startsAt ? at : Math.min(voice.endsAt, at + 0.018);
            voice.gate.gain.linearRampToValueAtTime(0, voice.endsAt);
            voice.source.stop(voice.endsAt);
        }
    }

    function releaseBass(time) {
        const now = Tone.getContext().immediate();
        releaseBassVoices(Math.max(time ?? now, now));
    }

    function stopBass(time) {
        if (!mixer) return;
        const at = Math.max(time, Tone.getContext().immediate());
        mixer.duck.gain.cancelAndHoldAtTime(at);
        mixer.duck.gain.linearRampToValueAtTime(1, at + 0.015);
        releaseBassVoices(at);
    }

    return {
        getInstrument, setVolume, setReverb, setInstrumentFamily, setGenreMix,
        getDrumOutput: () => getMixer().drums,
        playBass, duckBass, releaseBass, stopBass,
    };
}

function scanBuffer(buffer) {
    let peak = 0;
    let energy = 0;
    let frames = 0;
    for (let channel = 0; channel < buffer.numberOfChannels; channel += 1) {
        const samples = buffer.getChannelData(channel);
        frames += samples.length;
        for (const sample of samples) {
            peak = Math.max(peak, Math.abs(sample));
            energy += sample * sample;
        }
    }
    return { peak, rms: Math.sqrt(energy / frames) };
}

function makeBassWave(context, harmonics) {
    const buffer = context.createBuffer(1, 512, context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let index = 0; index < samples.length; index += 1) {
        const phase = (2 * Math.PI * index) / samples.length;
        samples[index] = harmonics.reduce((sum, level, harmonic) => (
            sum + level * Math.sin(phase * (harmonic + 1))
        ), 0);
    }
    const gain = Tone.dbToGain(bassPeak) / scanBuffer(buffer).peak;
    for (let index = 0; index < samples.length; index += 1) samples[index] *= gain;
    return buffer;
}

function makeRoomImpulse(preset) {
    const context = Tone.getContext();
    const sampleRate = context.sampleRate;
    const length = Math.round(sampleRate * preset.duration);
    const preDelay = Math.round(sampleRate * preset.preDelay);
    const impulse = context.createBuffer(2, length, sampleRate);

    for (let channel = 0; channel < impulse.numberOfChannels; channel += 1) {
        const samples = impulse.getChannelData(channel);
        let smoothedNoise = 0;
        for (let index = preDelay; index < length; index += 1) {
            const remaining = (length - index) / (length - preDelay);
            smoothedNoise = preset.smoothing * smoothedNoise + (1 - preset.smoothing) * (Math.random() * 2 - 1);
            samples[index] = smoothedNoise * remaining ** preset.decay;
        }
    }

    return impulse;
}
const drumPeakDbfs = {
    kick: -12, clap: -16, snare: -18, "open-hat": -20, "closed-hat": -22, shaker: -24,
};

function createHouseDrums(output) {
    const context = Tone.getContext();
    const bus = context.createGain();
    Tone.connect(bus, output);

    const buffers = createHouseDrumBuffers(context);
    const activeHits = new Set();

    function trigger(id, time = context.immediate()) {
        const buffer = buffers.get(id);
        if (!buffer) return;

        const source = context.createBufferSource();
        const gate = context.createGain();
        const startsAt = Math.max(time, context.immediate());
        const hit = { source, gate, startsAt, endsAt: startsAt + buffer.duration, fadeStartsAt: Infinity };

        source.buffer = buffer;
        source.connect(gate);
        gate.connect(bus);
        activeHits.add(hit);
        source.onended = () => {
            activeHits.delete(hit);
            source.disconnect();
            gate.disconnect();
        };
        source.start(startsAt);
    }

    function stop(time = context.immediate()) {
        const at = Math.max(time, context.immediate());

        for (const hit of activeHits) {
            if (at >= hit.endsAt || at >= hit.fadeStartsAt) continue;

            hit.fadeStartsAt = at;
            hit.gate.gain.cancelScheduledValues(at);
            if (at <= hit.startsAt) {
                hit.gate.gain.setValueAtTime(0, at);
                hit.source.stop(at);
            } else {
                const end = Math.min(at + 0.008, hit.endsAt);
                hit.gate.gain.setValueAtTime(1, at);
                hit.gate.gain.linearRampToValueAtTime(0, end);
                hit.source.stop(end);
            }
        }
    }

    return { trigger, stop };
}

function createHouseDrumBuffers(context) {
    const rate = context.sampleRate;
    const tau = 2 * Math.PI;

    function noiseBand(lowCut, highCut) {
        const lowCoefficient = 1 - Math.exp(-tau * lowCut / rate);
        const highCoefficient = 1 - Math.exp(-tau * highCut / rate);
        let low = 0;
        let band = 0;

        return () => {
            const white = 2 * Math.random() - 1;
            low += lowCoefficient * (white - low);
            band += highCoefficient * (white - low - band);
            return band;
        };
    }

    function build(id, duration, waveform) {
        const size = Math.ceil(rate * duration);
        const buffer = context.createBuffer(1, size, rate);
        const samples = buffer.getChannelData(0);
        let maximum = 0;

        for (let index = 0; index < size; index += 1) {
            const time = index / rate;
            const attack = Math.min(1, time / 0.0009);
            const tail = Math.min(1, (size - 1 - index) / (0.012 * rate));
            samples[index] = waveform(time) * attack * tail;
            maximum = Math.max(maximum, Math.abs(samples[index]));
        }

        const target = 10 ** (drumPeakDbfs[id] / 20);
        const gain = maximum > 0 ? target / maximum : 0;
        for (let index = 0; index < size; index += 1) samples[index] *= gain;
        return buffer;
    }

    const clapNoise = noiseBand(720, 3400);
    const snareNoise = noiseBand(650, 6400);
    const openNoise = noiseBand(3700, 12300);
    const closedNoise = noiseBand(6100, 13900);
    const shakerNoise = noiseBand(2600, 9200);
    const clapOffsets = [0, 0.011, 0.021];

    return new Map([
        ["kick", build("kick", 0.33, (time) => {
            const phase = tau * (45 * time + 2.25 * (1 - Math.exp(-time / 0.018)));
            const body = Math.sin(phase) * Math.exp(-time / 0.083);
            const click = 0.12 * Math.sin(tau * 1550 * time) * Math.exp(-time / 0.002);
            return body + click;
        })],
        ["clap", build("clap", 0.19, (time) => {
            const transients = clapOffsets.reduce((sum, offset) => (
                time < offset ? sum : sum + Math.exp(-(time - offset) / 0.004)
            ), 0);
            return clapNoise() * (0.25 * Math.exp(-time / 0.047) + transients);
        })],
        ["snare", build("snare", 0.22, (time) => {
            const body = 0.32 * Math.sin(tau * 175 * time) + 0.14 * Math.sin(tau * 326 * time);
            return body * Math.exp(-time / 0.034) + snareNoise() * Math.exp(-time / 0.053);
        })],
        ["open-hat", build("open-hat", 0.34, (time) => {
            const metal = 0.07 * (Math.sin(tau * 7313 * time) + Math.sin(tau * 10337 * time));
            return (openNoise() + metal) * Math.exp(-time / 0.098);
        })],
        ["closed-hat", build("closed-hat", 0.076, (time) => {
            const metal = 0.06 * Math.sin(tau * 8549 * time);
            return (closedNoise() + metal) * Math.exp(-time / 0.018);
        })],
        ["shaker", build("shaker", 0.065, (time) => {
            const grains = Math.sin(tau * 117 * time) ** 2;
            return shakerNoise() * grains * Math.exp(-time / 0.022);
        })],
    ]);
}
const beatsPerBar = 4;
const stepsPerBar = 16;
const pulsesPerStep = 4;
const pulsesPerBar = stepsPerBar * pulsesPerStep;
const semitones = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const sharpNames = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const flatNames = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const blackKeys = new Set([1, 3, 6, 8, 10]);
const noteColors = ["#ff7858", "#ffb950", "#c9fd64", "#6fe2ed", "#ec87f6"];
let instrumentAudio;
let drumAudio;
let activePlayback;

window.addEventListener("load", setup);

function setup() {
    const grid = document.querySelector("#rap-chords");
    const template = document.querySelector("#rap-card-template");
    const models = [];
    for (const progression of progressions) {
        const card = template.content.firstElementChild.cloneNode(true);
        const find = (name) => card.querySelector(`.${name}`);
        const model = {
            card,
            button: find("chord-card__play"),
            tempo: find("tempo-input"),
            instrumentSelect: find("instrument-input"),
            volume: find("volume-input"),
            reverb: find("reverb-input"),
            style: find("style-input"),
            transpose: find("transpose-input"),
            key: find("key-input"),
            pattern: find("pattern-input"),
            shakerDensity: find("shaker-density"),
            roll: find("piano-roll"),
            progression: { ...progression },
            customVoicings: {},
            enabledDrums: new Set(),
            reverbEnabled: true,
            autoBass: false,
            loop: false,
        };

        find("chord-card__name").textContent = progression.style;
        find("roll-scroll").setAttribute("aria-label", `${progression.style} piano roll`);
        model.button.setAttribute("aria-label", `Play ${progression.style}`);
        const defaultBpm = bpmByProgression.get(progression.id) ?? genrePresets[progression.style]?.bpm ?? 120;
        model.tempo.value = String(defaultBpm);
        find("tempo-value").textContent = model.tempo.value;

        for (const mood of progression.moods ?? []) {
            const tag = document.createElement("li");
            tag.textContent = mood;
            find("chord-card__moods").append(tag);
        }

        const labels = [
            [model.tempo, "tempo (BPM)"], [model.instrumentSelect, "instrument"],
            [model.volume, "volume"], [model.reverb, "reverb level"],
            [model.style, "playing style"], [model.transpose, "transpose"],
            [model.key, "random key"], [model.pattern, "drum pattern"],
            [model.shakerDensity, "shaker hits per bar"],
        ];
        for (const [element, label] of labels) element.setAttribute("aria-label", `${progression.style} ${label}`);

        populateInstrumentSelect(model.instrumentSelect);
        for (const style of initialPlayingStyles) appendOption(model.style, style.id, style.name);
        model.style.value = "sustained";
        for (const key of [...new Set([...sharpNames, ...flatNames])]) {
            appendOption(model.key, `${key} Major`);
            appendOption(model.key, `${key} Minor`);
        }
        model.key.value = progression.key;

        bindCardControls(model, find);
        refreshRoll(model);
        grid.append(card);
        models.push(model);
    }
    setupMoodFilter(models);
}

function setupMoodFilter(models) {
    const options = document.querySelector("#rap-mood-options");
    const clear = document.querySelector("#rap-mood-clear");
    const count = document.querySelector("#rap-mood-count");
    const empty = document.querySelector("#rap-mood-empty");
    const selected = new Set();
    const buttons = new Map();

    function refreshFilter() {
        let visible = 0;
        for (const model of models) {
            const tags = model.progression.moods ?? [];
            const matches = selected.size === 0 || tags.some((mood) => selected.has(mood));
            if (!matches && activePlayback?.model === model) stopPlayback();
            model.card.hidden = !matches;
            if (matches) visible += 1;
        }
        for (const [mood, button] of buttons) {
            button.setAttribute("aria-pressed", String(selected.has(mood)));
        }
        clear.disabled = selected.size === 0;
        count.textContent = `${visible} ${visible === 1 ? "progression" : "progressions"}`;
        empty.hidden = visible > 0;
    }

    for (const mood of moods) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "mood-toggle";
        button.textContent = mood;
        button.addEventListener("click", () => {
            if (selected.has(mood)) selected.delete(mood);
            else selected.add(mood);
            refreshFilter();
        });
        buttons.set(mood, button);
        options.append(button);
    }

    clear.addEventListener("click", () => {
        selected.clear();
        refreshFilter();
        buttons.values().next().value?.focus();
    });
    refreshFilter();
}

function appendOption(select, value, label = value) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    select.append(option);
}

function populateInstrumentSelect(select) {
    const groups = new Map();
    for (const instrument of instruments) {
        if (!groups.has(instrument.group)) {
            const group = document.createElement("optgroup");
            group.label = instrument.group;
            groups.set(instrument.group, group);
            select.append(group);
        }
        appendOption(groups.get(instrument.group), instrument.id, instrument.name);
    }
    select.value = instruments[0].id;
}

function bindCardControls(model, find) {
    const { card, tempo, instrumentSelect, volume, reverb, transpose } = model;
    const isActive = () => activePlayback?.model === model;

    function updateTempo() {
        find("tempo-value").textContent = tempo.value;
        if (isActive() && activePlayback.transport) activePlayback.transport.bpm.value = tempo.valueAsNumber;
    }

    function updateInstrument() {
        if (isActive() && activePlayback.transport) queueInstrument(activePlayback, instrumentSelect.value);
    }

    function updateReverb() {
        if (isActive()) instrumentAudio?.setReverb(model.reverbEnabled, reverb.valueAsNumber / 100);
    }

    function bindToggle(name, property, onChange) {
        const button = find(name);
        button.addEventListener("click", () => {
            model[property] = !model[property];
            button.setAttribute("aria-pressed", String(model[property]));
            onChange?.();
        });
    }

    tempo.addEventListener("input", updateTempo);
    instrumentSelect.addEventListener("change", updateInstrument);
    volume.addEventListener("input", () => {
        find("volume-value").textContent = `${volume.value}%`;
        if (isActive()) instrumentAudio?.setVolume(volume.valueAsNumber / 100);
    });
    bindToggle("reverb-toggle", "reverbEnabled", () => {
        reverb.disabled = !model.reverbEnabled;
        updateReverb();
    });
    reverb.addEventListener("input", () => {
        find("reverb-value").textContent = `${reverb.value}%`;
        updateReverb();
    });
    bindToggle("bass-toggle", "autoBass");
    bindToggle("loop-toggle", "loop");

    model.style.addEventListener("change", () => refreshRoll(model));
    transpose.addEventListener("input", () => {
        const amount = transpose.valueAsNumber;
        find("transpose-value").textContent = `${amount > 0 ? "+" : ""}${amount} st`;
        refreshRoll(model);
    });

    for (const toggle of card.querySelectorAll(".drum-toggle")) {
        toggle.addEventListener("click", () => {
            const id = toggle.dataset.drum;
            const enabled = !model.enabledDrums.has(id);
            if (enabled) model.enabledDrums.add(id);
            else model.enabledDrums.delete(id);
            toggle.setAttribute("aria-pressed", String(enabled));
        });
    }

    find("shuffle-button").addEventListener("click", () => {
        const { style, bars } = model.progression;
        const generated = randomProgression(style, model.key.value, bars);
        if (isActive()) stopPlayback();
        model.progression = { ...model.progression, key: model.key.value, bars: generated.bars };
        model.customVoicings = generated.voicings;
        refreshRoll(model);
        setStatus(`New ${style} progression in ${model.key.value}.`);
    });
    find("midi-button").addEventListener("click", () => downloadMidi(model));
    find("preset-button").addEventListener("click", () => {
        const preset = genrePresets[model.progression.style];
        tempo.value = preset.bpm;
        instrumentSelect.value = preset.instrument;
        model.style.value = preset.playingStyle;
        model.pattern.value = "genre";
        updateTempo();
        updateInstrument();
        refreshRoll(model);
        setStatus(`${model.progression.style} preset applied.`);
    });
    model.button.addEventListener("click", () => playProgression(model));
}

function noteNumber(note) {
    const [, letter, accidental, octave] = /^([A-G])([#b]?)(-?\d+)$/.exec(note);
    const adjustment = accidental === "#" ? 1 : accidental === "b" ? -1 : 0;
    return (Number(octave) + 1) * 12 + semitones[letter] + adjustment;
}

function midiName(pitch, flats = false) {
    return `${(flats ? flatNames : sharpNames)[pitch % 12]}${Math.floor(pitch / 12) - 1}`;
}

function transposeSymbol(symbol, amount) {
    if (!amount) return symbol;
    const [, root, suffix] = /^([A-G][#b]?)(.*)$/.exec(symbol);
    const names = root.endsWith("b") ? flatNames : sharpNames;
    return names[(noteNumber(`${root}4`) + amount) % 12] + suffix;
}

function originalChordNotes(model, chord) {
    return model.customVoicings[chord] ?? voicings[chord];
}

function soundingChordNotes(model, chord, amount) {
    const notes = originalChordNotes(model, chord);
    return amount ? notes.map((note) => midiName(noteNumber(note) + amount, note.includes("b"))) : notes;
}

function refreshRoll(model) {
    const amount = model.transpose.valueAsNumber;
    const { bars, key } = model.progression;
    const noteLists = bars.map((chord) => soundingChordNotes(model, chord, amount));
    const pitchNumbers = noteLists.flat().map(noteNumber);
    const lowest = Math.min(48 + amount, ...pitchNumbers);
    const highest = Math.max(76 + amount, ...pitchNumbers);
    const labels = bars.map((chord) => transposeSymbol(chord, amount));
    model.card.querySelector(".chord-card__key").textContent = transposeSymbol(key, amount);
    model.card.querySelector(".chord-card__notes").textContent = labels.join(" · ");
    model.roll.replaceChildren();
    renderPianoRoll(model.roll, labels, noteLists, model.style.value, lowest, highest);
}

function renderPianoRoll(roll, bars, noteLists, style, lowest, highest) {
    const coloredNotes = noteLists.map((notes) => {
        const rows = new Map(notes.map((name) => [noteNumber(name), []]));
        const colors = new Map(notes.map((name, index) => [name, noteColors[index % noteColors.length]]));
        for (const event of getChordEvents(style, notes)) {
            for (const name of event.notes) {
                rows.get(noteNumber(name)).push({ name, color: colors.get(name), step: event.step, length: event.length });
            }
        }
        return rows;
    });
    const heading = document.createElement("div");
    heading.className = "roll-row roll-row--heading";
    heading.append(document.createElement("span"));

    bars.forEach((chord, index) => {
        const label = document.createElement("span");
        label.className = "roll-bar-label";
        label.textContent = chord;
        label.title = `Bar ${index + 1}: ${chord}`;
        heading.append(label);
    });
    roll.append(heading);

    for (let pitch = highest; pitch >= lowest; pitch -= 1) {
        const keyIndex = pitch % 12;
        const row = document.createElement("div");
        row.className = "roll-row";
        row.classList.toggle("roll-row--black", blackKeys.has(keyIndex));
        const key = document.createElement("span");
        key.className = "roll-key";
        if (keyIndex === 0) key.textContent = midiName(pitch);
        row.append(key);

        for (const notes of coloredNotes) {
            const track = document.createElement("span");
            track.className = "roll-track";
            for (const note of notes.get(pitch) ?? []) {
                const block = document.createElement("span");
                block.className = "roll-note";
                block.textContent = note.name;
                block.title = note.name;
                block.style.setProperty("--note-color", note.color);
                block.style.setProperty("--note-left", `${note.step / stepsPerBar * 100}%`);
                block.style.setProperty("--note-length", `${note.length / stepsPerBar * 100}%`);
                track.append(block);
            }
            row.append(track);
        }
        roll.append(row);
    }
    const playhead = document.createElement("span");
    playhead.className = "roll-playhead";
    roll.append(playhead);
}

function downloadMidi(model) {
    const { progression, tempo, transpose, style } = model;
    const bytes = makeProgressionMidi(progression, {
        bpm: tempo.valueAsNumber,
        semitones: transpose.valueAsNumber,
        playingStyle: style.value,
        notesForChord: (symbol) => originalChordNotes(model, symbol),
    });
    const url = URL.createObjectURL(new Blob([bytes], { type: "audio/midi" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `chordsoul-${progression.style.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.mid`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function setStatus(message) {
    document.querySelector("#rap-status").textContent = message;
}

async function queueInstrument(playback, instrumentId) {
    playback.nextInstrument = undefined;
    try {
        const instrument = await instrumentAudio.getInstrument(instrumentId);
        if (activePlayback === playback && playback.model.instrumentSelect.value === instrumentId) {
            playback.nextInstrument = { instrument, id: instrumentId };
        }
    } catch {
        if (activePlayback === playback && playback.model.instrumentSelect.value === instrumentId) {
            setStatus("The selected instrument could not load.");
        }
    }
}

function setButtonState(model, playing) {
    const { button, progression } = model;
    button.querySelector(".play-label").textContent = playing ? "Stop" : "Play";
    button.setAttribute("aria-label", `${playing ? "Stop" : "Play"} ${progression.style}`);
    button.classList.toggle("chord-card__play--stop", playing);
}

function stopPlayback() {
    const playback = activePlayback;
    if (!playback) return;
    activePlayback = undefined;

    const { model, transport, instrument, drums, event, frame, endTimer } = playback;
    clearTimeout(endTimer);
    cancelAnimationFrame(frame);
    if (transport) {
        if (event !== undefined) transport.clear(event);
        transport.stop();
        const time = Tone.getContext().immediate();
        instrument?.releaseAll(time);
        instrumentAudio.stopBass(time);
        drums?.stop(time);
    }
    model.card.classList.remove("chord-card--playing");
    model.roll.style.removeProperty("--play-progress");
    setButtonState(model, false);
    setStatus("");
}

async function playProgression(model) {
    const wasActive = activePlayback?.model === model;
    stopPlayback();
    if (wasActive) return;

    const playback = { model, nextPulse: 0, releasePulse: -1, bassReleasePulse: -1, bassPlaying: false };
    activePlayback = playback;
    setButtonState(model, true);

    try {
        setStatus("Loading instrument…");
        await Tone.start();
        if (activePlayback !== playback) return;
        instrumentAudio ??= createInstrumentAudio();
        instrumentAudio.setVolume(model.volume.valueAsNumber / 100);
        instrumentAudio.setReverb(model.reverbEnabled, model.reverb.valueAsNumber / 100);
        instrumentAudio.setGenreMix(model.progression.style);
        const instrumentId = model.instrumentSelect.value;
        const instrument = await instrumentAudio.getInstrument(instrumentId);
        if (activePlayback !== playback) return;
        instrumentAudio.setInstrumentFamily(instrumentId);

        const transport = Tone.getTransport();
        playback.transport = transport;
        playback.instrument = instrument;
        drumAudio ??= createHouseDrums(instrumentAudio.getDrumOutput());
        playback.drums = drumAudio;
        if (model.instrumentSelect.value !== instrumentId) queueInstrument(playback, model.instrumentSelect.value);

        transport.bpm.value = model.tempo.valueAsNumber;
        const ticksPerBar = transport.PPQ * beatsPerBar;
        const ticksPerPulse = ticksPerBar / pulsesPerBar;
        playback.totalPulses = model.progression.bars.length * pulsesPerBar;
        playback.totalTicks = model.progression.bars.length * ticksPerBar;
        playback.event = transport.scheduleRepeat((time) => schedulePulse(playback, time), `${ticksPerPulse}i`, "0i");

        model.card.classList.add("chord-card--playing");
        setStatus(`Playing ${model.progression.style}.`);
        transport.start(undefined, 0);
        updatePlayhead(playback);
    } catch {
        if (activePlayback === playback) {
            stopPlayback();
            setStatus("Audio could not start. Check your connection and try again.");
        }
    }
}

function schedulePulse(playback, time) {
    if (activePlayback !== playback || playback.finishing) return;
    const { model } = playback;
    const absolute = playback.nextPulse++;
    const cyclePulse = absolute % playback.totalPulses;
    if (absolute > 0 && cyclePulse === 0 && !model.loop) {
        finishCycle(playback, time);
        return;
    }
    const pulse = cyclePulse % pulsesPerBar;
    if (playback.releasePulse === absolute) playback.instrument.releaseAll(time);

    if (pulse === 0) {
        if (playback.nextInstrument) {
            playback.instrument.releaseAll(time);
            playback.instrument = playback.nextInstrument.instrument;
            instrumentAudio.setInstrumentFamily(playback.nextInstrument.id);
            playback.nextInstrument = undefined;
        }
        const symbol = model.progression.bars[Math.floor(cyclePulse / pulsesPerBar)];
        const shift = model.transpose.valueAsNumber;
        playback.shift = shift;
        playback.chordEvents = indexEvents(getChordEvents(model.style.value, soundingChordNotes(model, symbol, shift)));
        playback.bassEvents = indexEvents(getBassEvents(model.progression.style, symbol));
    }

    const chord = playback.chordEvents.get(pulse);
    if (chord) {
        playback.instrument.triggerAttack(chord.notes, time, 0.75);
        playback.releasePulse = absolute + Math.round(chord.length * pulsesPerStep);
    }

    const bass = playback.bassEvents.get(pulse);
    if (playback.bassPlaying && (!model.autoBass || playback.bassReleasePulse === absolute)) {
        instrumentAudio.releaseBass(time);
        playback.bassPlaying = false;
    }
    if (model.autoBass && bass) {
        instrumentAudio.playBass(midiName(bass.midi + playback.shift), time);
        playback.bassReleasePulse = absolute + Math.round(bass.length * pulsesPerStep);
        playback.bassPlaying = true;
    }

    if (pulse % pulsesPerStep === 0) playDrumStep(playback, pulse / pulsesPerStep + 1, time);
}

function indexEvents(events) {
    return new Map(events.map((event) => [Math.round(event.step * pulsesPerStep), event]));
}

function playDrumStep(playback, step, time) {
    const { model, drums } = playback;
    const patterns = model.pattern.value === "genre" ? genrePresets[model.progression.style].drums : fourOnTheFloor;
    for (const id of model.enabledDrums) {
        const denseShaker = id === "shaker" && model.shakerDensity.value === "16";
        if (denseShaker || patterns[id].includes(step)) {
            drums.trigger(id, time);
            if (id === "kick" && model.autoBass) instrumentAudio.duckBass(time);
        }
    }
}

function finishCycle(playback, time) {
    playback.finishing = true;
    playback.instrument.releaseAll(time);
    instrumentAudio.stopBass(time);
    playback.drums.stop(time);
    const remaining = Math.max(0, time - Tone.getContext().immediate());
    playback.endTimer = setTimeout(() => {
        if (activePlayback === playback) stopPlayback();
    }, remaining * 1000);
}

function updatePlayhead(playback) {
    const ticks = Math.max(0, playback.transport.getTicksAtTime(Tone.getContext().immediate()));
    const position = playback.finishing ? 1 : ticks % playback.totalTicks / playback.totalTicks;
    playback.model.roll.style.setProperty("--play-progress", `${position * 100}%`);
    playback.frame = requestAnimationFrame(() => updatePlayhead(playback));
}
