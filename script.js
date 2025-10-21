const textEl = document.getElementById('text')
const speedEl = document.getElementById('speed')
const text = 'It is fascinating how something as ordinary as typing can feel so interactive  Each word that appears is like a tiny spark, bringing a simple message to life. You start noticing the rhythm, the pauses, and the flow, almost as if the letters themselves have their own personality and are speaking directly to you.And that little bit of magic can make even a short message feel memorable ❤️❤️❤️❤️   thankyou'
let idx = 1
let speed = 300 / speedEl.value

writeText()

function writeText() {
    textEl.innerText = text.slice(0, idx)

    idx++

    if(idx > text.length) {
        idx = 1
    }

    setTimeout(writeText, speed)
}



speedEl.addEventListener('input', (e) => speed = 300 / e.target.value)
