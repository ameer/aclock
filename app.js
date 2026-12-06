// Constants
const lettersMap = {
    1: 'one',
    2: 'two',
    3: 'three',
    4: 'four',
    5: 'five',
    6: 'six',
    7: 'seven',
    8: 'eight',
    9: 'nine',
    10: 'ten',
    11: 'eleven',
    12: 'twelve',
    AM: 'am',
    PM: 'pm',
}
const rows = 'ITLISASHEREACQUARTERDCTWENTYXFIVEHALFSTENFTOPASTERUNINEONESIXTHREEFOURFIVETWOEIGHTELEVENSEVENTWELVETENSEOCLOCKHNDMADEAMPM'
const wordRanges = [
    [0, 2, 'it'],
    [3, 5, 'is'],
    [11, 12, 'a'],
    [13, 20, 'quarter'],
    [22, 28, 'twenty'],
    [29, 33, 'm5'],
    [33, 37, 'half'],
    [38, 41, 'm10'],
    [42, 44, 'to'],
    [44, 48, 'past'],
    [51, 55, 'nine'],
    [55, 58, 'one'],
    [58, 61, 'six'],
    [61, 66, 'three'],
    [66, 70, 'four'],
    [70, 74, 'five'],
    [74, 77, 'two'],
    [77, 82, 'eight'],
    [82, 88, 'eleven'],
    [88, 93, 'seven'],
    [93, 99, 'twelve'],
    [99, 102, 'ten'],
    [104, 110, 'oclock'],
    [117, 119, 'am'],
    [119, 121, 'pm'],
]

// Helpers
function generateLettersList() {
    const lettersList = rows.split('').map(i => ({ t: i, cssClass: '' }))

    for (let i = 0; i < wordRanges.length; i++) {
        const [start, end, css] = wordRanges[i]
        for (let j = start; j < end; j++) {
            lettersList[j].cssClass = css
        }
    }
    return lettersList
}

// Real App :)
const letters = generateLettersList()
function timeToWords(date) {
    let hour = date.getHours()
    let m = Math.round(date.getMinutes() / 5) * 5
    if (m === 60) { m = 0; hour++ }
    if (m > 30) hour++
    const words = {
        0: 'oclock', 5: 'm5 past', 10: 'm10 past', 15: 'a quarter past',
        20: 'twenty past', 25: 'twenty m5 past', 30: 'half past',
        35: 'twenty m5 to', 40: 'twenty to', 45: 'a quarter to',
        50: 'm10 to', 55: 'm5 to'
    }
    const dayPeriod = hour % 24 < 12 ? 'am' : 'pm'
    return [lettersMap[hour % 12 || 12], ...words[m].split(' '), dayPeriod]
}
function updater() {
    const date = new Date()
    // For test: date.setHours(4,45)
    const active = new Set(['it', 'is', ...timeToWords(date)])
    for (const el of clock.querySelectorAll('.letter')) {
        el.classList.toggle('on', active.has(el.dataset.word))
    }
}
const clock = document.getElementById("clock");
for (let i = 0; i < letters.length; i++) {
    const letter = letters[i];
    const letterDiv = document.createElement("div");
    letterDiv.classList.add("letter");
    if (letter.cssClass) {
        letterDiv.dataset.word = letter.cssClass
    }
    letterDiv.textContent = letter.t;
    clock.appendChild(letterDiv);
}
updater()
setInterval(updater, 5000)
