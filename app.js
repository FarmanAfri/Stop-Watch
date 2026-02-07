var minutes = 0;
var seccond = 0;
var milisecond = 0;


 var getmin = document.getElementById('min')
var getsec = document.getElementById('sec')
var getmilisec = document.getElementById('milisec')
var setInterval;

function start(){
   
setInterval= setInterval(function(){
    milisecond++
   getmilisec.innerHTML = milisecond
   if(milisecond >= 100){
    seccond++
    getsec.innerHTML = seccond
    milisecond = 0
   }
   else if(seccond >= 6){
    minutes++
    getmin.innerHTML = minutes
    minutes = 0
   }
},10)
document.getElementById('sss').disabled = true
}

function stop(){
clearInterval(setInterval)
document.getElementById('sss').disabled = false
}

    function reset(){
        minutes = 0
        seccond = 0
        milisecond = 0
        getmin.innerHTML = minutes
        getsec.innerHTML= seccond
        getmilisec.innerHTML =milisecond
    }