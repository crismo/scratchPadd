
setAlertPipe();

function setAlertPipe() {
    if (alert === undefined) {
        var alert = console.log;
    }

}

alert("Hei");