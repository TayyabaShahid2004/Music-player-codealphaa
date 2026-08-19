let audio=document.getElementById("audio");
let previousbtn=document.getElementById("prev");
let Nextbtn=document.getElementById("next");
let Playbtn=document.getElementById("play");
let progressbar=document.getElementById("progress");
let coverimage=document.getElementById("coverimage");
let playlist=document.getElementById("playlist");
let volume=document.getElementById("range");
let duration=document.getElementById("duration");
let songTitle=document.getElementById("songtitle");
let artist=document.getElementById("artist");
let time=document.getElementById("currenttime");

const songs=[
    {
        title:" Song name:Dil Dil Pakistan",
        artist:"Singer:Atif Aslam",
        src:"s1.mpeg",
        pic:"OIP.webp"
    },
    {
        title:"Song name:All is well",
        artist:" Singer:Rahet Fateh Ali khan",
        src:"s2.mpeg",
        pic:"OIF.webp"
    },
    {
        title:"Song name:Aese zamen",
        artist:"Singer:Ali Zafar",
        src:"s3.mpeg",
        pic:"p3.webp"
    },
];
let currentsong=0;
function loadsong(index){
    const song=songs[index];
    songTitle.textContent=song.title;
    artist.textContent=song.artist;
    audio.src=song.src;
    coverimage.src=song.pic;
    updateplaylist();
}
function playsong(){
    audio.play();
    Playbtn.textContent="⏸️";
}
function pausesong(){
    audio.pause();
    Playbtn.textContent="▶";
}
 Nextbtn.addEventListener("click",()=>{


    currentsong++;
    if(currentsong>=songs.length){
        currentsong=0;
    }
    loadsong(currentsong);
    playsong();
 });

 previousbtn.addEventListener("click",()=>{


    currentsong--;
    if(currentsong<0){
       currentsong=songs.length-1;
    }
    loadsong(currentsong);
    playsong();
 });

Playbtn.addEventListener("click",()=>{
    if(audio.paused){
        playsong();
    }
    else{
        pausesong();
    }

});
//update progress
audio.addEventListener("timeupdate",()=>{
    if(audio.duration){
        const progresspercent=(audio.currentTime/audio.duration)*100;
        progressbar.value=progresspercent;
    }
    time.textContent=formatTime(audio.currentTime);
});
//song duration
audio.addEventListener("loadedmetadata",()=>{
    duration.textContent=formatTime(audio.duration);
}
);
//change progress
progressbar.addEventListener("input",()=>{
    if(audio.duration){
        audio.currentTime=(progressbar.value/100)*audio.duration;
    }
}
);
volume.addEventListener("input",()=>{
    audio.volume=volume.value;
}
);
audio.addEventListener("ended",()=>{
    Nextbtn.click();
}
);
//format time
function formatTime(time) {
    if(isNaN(time)){
        return"0:00";
    }
    const minutes=Math.floor(time/60);
    const seconds=Math.floor(time%60);
    return `${minutes}:${seconds<10?"0" :""}${seconds}`; 
}
//create playist
function createplayist(){
    playlist.innerHTML="";
    songs.forEach((song,index)=>{
        const div=document.createElement("div");
        div.classList.add("song");
        div.innerHTML=`
        <span>${song.title} </span>
        <span>${song.artist} </span>
        `;
        div.addEventListener("click",()=>{
            currentsong=index;
        loadsong(currentsong);
        playsong();
});
    playlist.appendChild(div);
});
}

//function active
function updateplaylist(){
    const Allsongs=document.querySelectorAll(".song");
    Allsongs.forEach((song,index)=>{
        song.classList.toggle(
            "active",
            index===currentsong
        );
    });
}
createplayist();
loadsong(currentsong);








