const start = document.querySelector('#start')
const stop = document.querySelector('#stop')
const reset = document.querySelector('#reset')
const timer = document.querySelector('#timer')


let timeSec = 300;
let interval;

const timeCount = () => {
    let minute = Math.floor(timeSec / 60)
    let secend = timeSec % 60

    let minute_To_String = minute.toString().padStart(2, '0')
    let secend_To_String = secend.toString().padStart(2, '0')

    timer.innerHTML = `${minute_To_String}:${secend_To_String}`
}

start.addEventListener('click', function () {
    interval = setInterval(() => {
        timeSec--;
        timeCount()

        if (timeSec === -1) {
            alert('times up!')
            clearInterval(interval);

            timeSec = 300;
            timeCount();

        }
    }, 1000)
})

stop.addEventListener('click', function () {

    clearInterval(interval)
    timeCount()
})


reset.addEventListener('click', function () {

    clearInterval(interval)
    timeSec = 300;
    timeCount()
})


