// function actualTime() {
//     var actualDate = new Date();

//     var actualTime = actualDate.toString();
//     var actualHour = actualTime.slice(16, 18);
//     var actualMinute = actualTime.slice(19, 21);
//     var actualSecond = actualTime.slice(22, 24);

//     $('#setTimeMinutes').html(actualHour);
//     $('#setTimeSeconds').html(actualMinute);

//     if (actualSecond % 2 == 1) {
//         document.getElementById('separator').style.visibility = 'hidden';
//     } else {
//         document.getElementById('separator').style.visibility = 'visible';
//     }

// }
// setInterval(actualTime, 1000);


var minutes = 0;
var seconds = 0;

function minutesIncrementation() {

    if (minutes < 0) {
        minutes == 0;
    } else {
        minutes = minutes + 1;
        // console.log(minutes);
    } if (minutes < 10) {
        $('#setTimeMinutes').html("0" + minutes);
    } else {
        $('#setTimeMinutes').html(minutes);
    }
}
function minutesDecrementation() {
    if (minutes == 0) {
        return;
    } else {
        minutes = minutes - 1;
        // console.log(minutes);
    } if (minutes < 10) {
        $('#setTimeMinutes').html("0" + minutes);
    } else {
        $('#setTimeMinutes').html(minutes);
    }
}
function secondsIncrementation() {
    if (seconds < 0) {
        seconds == 0;
    } else {
        seconds = seconds + 5;
        // console.log(seconds);
    } if (seconds < 10) {
        $('#setTimeSeconds').html("0" + seconds);
    } else {
        $('#setTimeSeconds').html(seconds);
    }
}

function secondsDecrementation() {
    if (seconds == 0) {
        return;
    } else {
        seconds = seconds - 5;
        // console.log(seconds);
    } if (seconds < 10) {
        $('#setTimeSeconds').html("0" + seconds);
    } else {
        $('#setTimeSeconds').html(seconds);
    }
}

function startCountdown() {
    var setTime = minutes * 60 + seconds;
    var leftTime = setTime;
    function countdown() {
        if (setTime == 0) {
            return
        } else {
            setTime = setTime - 1;

            var countMinutes = Math.floor(setTime / 60);
            var countSeconds = setTime - 60 * countMinutes;

            if (countMinutes < 10) {
                $('#setTimeMinutes').html("0" + countMinutes);
            } else {
                $('#setTimeMinutes').html(countMinutes);
            }

            if (countSeconds < 10) {
                $('#setTimeSeconds').html("0" + countSeconds);
            } else {
                $('#setTimeSeconds').html(countSeconds);
            }
            // console.log(leftTime);
        }
        if (setTime >= 0.75 * leftTime) {
            document.getElementById('1').style.visibility = 'visible';
            document.getElementById('2').style.visibility = 'visible';
            document.getElementById('3').style.visibility = 'visible';
            document.getElementById('4').style.visibility = 'visible';
        } else if (setTime >= 0.5 * leftTime && setTime < 0.75 * leftTime) {
            document.getElementById('1').style.visibility = 'hidden';
            document.getElementById('2').style.visibility = 'visible';
            document.getElementById('3').style.visibility = 'visible';
            document.getElementById('4').style.visibility = 'visible';
        } else if (setTime >= 0.25 * leftTime && setTime < 0.5 * leftTime) {
            document.getElementById('1').style.visibility = 'hidden';
            document.getElementById('2').style.visibility = 'hidden';
            document.getElementById('3').style.visibility = 'visible';
            document.getElementById('4').style.visibility = 'visible';
        } else if (setTime < 0.25 * leftTime && setTime > 0) {
            document.getElementById('1').style.visibility = 'hidden';
            document.getElementById('2').style.visibility = 'hidden';
            document.getElementById('3').style.visibility = 'hidden';
            document.getElementById('4').style.visibility = 'visible';
        } else {
            document.getElementById('1').style.visibility = 'hidden';
            document.getElementById('2').style.visibility = 'hidden';
            document.getElementById('3').style.visibility = 'hidden';
            document.getElementById('4').style.visibility = 'hidden';
        }

    }

    setInterval(countdown, 1000);
}