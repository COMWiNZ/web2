let song = document.getElementById("song");
let progress = document.getElementById("progress");
let icon = document.getElementById("icon");

song.onloadedmetadata = function(){
    progress.max = song.duration;
}

song.ontimeupdate = function(){
    progress.value = song.currentTime;
}

progress.onchange = function(){
    song.currentTime = progress.value;
}

function togglePlay(){

    if(song.paused){
        song.play();
        icon.classList.remove("fa-play");
        icon.classList.add("fa-pause");
    } 
    else {
        song.pause();
        icon.classList.remove("fa-pause");
        icon.classList.add("fa-play");
    }

}