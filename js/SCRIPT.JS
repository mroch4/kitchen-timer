// function klik1() {
//     document.getElementById('1').style.visibility = 'hidden';
// }

// function klik2() {
//     $('#2').addClass('ukryte');
// }

function start() {
    var minutes = parseInt(document.getElementById('minutes').value);
    var seconds = parseInt(document.getElementById('seconds').value);

    if (typeof minutes === NaN) {
        minutes == 0
    }

    var time = minutes * 60 + seconds;
    function loop() {
        time = time - 1;
        console.log(time);
        if (time === 0) {
            return;
        }
    }
    setInterval(loop, 1000);
}


