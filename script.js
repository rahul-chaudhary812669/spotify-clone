  
   let currentsong = new Audio();
   
   let songs;



function secondsToMinutesSeconds(totalSeconds) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);

    // Pad both with leading zeros
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");

    return `${formattedMinutes}:${formattedSeconds}`;
}



async function getSongs(){
 let a = await fetch("http://127.0.0.1:5500/spotifyclone/songs/")
 let response = await a.text();
 let div = document.createElement("div");
 div.innerHTML = response;
 let as = div.getElementsByTagName("a");
   let songs = []
   for(let i = 0; i<as.length; i++){
    const element = as[i];
    if(element.href.endsWith(".mp3")){
        songs.push(element.href.split("/songs/")[1])
    }

   }
  return songs
}



const playmusic = (track , pause=false)=>{
     
    currentsong.src =  "songs/" + track;
    if(!pause){
     currentsong.play();
     play.src = "pause.svg";
    }
    document.querySelector(".songinfo").innerHTML = track;
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00"
     
}

async function main(){
 
  // get list of all songs 
     songs = await getSongs();
    playmusic(songs[0] , true)
  

  // show all the songs in the playlist

    let songUL = document.querySelector(".songlist").getElementsByTagName("ul")[0]
    for(const song of songs){
        songUL.innerHTML = songUL.innerHTML+ `<li> <img  src="musicicon.svg" alt="">
                    <div class="info">
                        <div>${song} </div>
                        <div> rahul</div>
                    </div>
                    <div class="playnow">
                        <span> play Now</span>
                     <img class="invert" src="play.svg" alt="">
                    </div>
                    
                </li>` ;
    }

// Attach an event listener to each song 
Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach((e)=>{
        e.addEventListener("click" ,  ()=>{
          playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
})
})

// attach an event listener to previous play and next

  play.addEventListener("click" , ()=>{
    if(currentsong.paused){
      currentsong.play();
      play.src="pause.svg"
    }else{
      currentsong.pause();
      play.src ="play.svg"
    }
  })
 
  // listen for time update event
   currentsong.addEventListener("timeupdate" , ()=>{
    console.log(currentsong.currentTime , currentsong.duration);
    document.querySelector(".songtime").innerHTML = `${secondsToMinutesSeconds(currentsong.currentTime)}/${secondsToMinutesSeconds(currentsong.duration)}`
     document.querySelector(".circle").style.left = (currentsong.currentTime/currentsong.duration)*100 +"%"
   })

   // add an event listener to seekbar
    document.querySelector(".seekbar").addEventListener("click" , (e)=>{
      console.log( e.target.getBoundingClientRect().width , e.offsetX);
      let precent = (e.offsetX/e.target.getBoundingClientRect().width)*100 ;
      document.querySelector(".circle").style.left =  precent + "%";
      currentsong.currentTime = ((currentsong.duration)*precent)/100;
  })
   
  // add an event listener to  hamburger
  document.querySelector(".hamburger").addEventListener("click" , ()=>{
    document.querySelector(".left").style.left = 0;
  })

  // add event listener to close
  document.querySelector(".close").addEventListener("click" , ()=>{
         console.log("its working")
          document.querySelector(".left").style.left = "-100%" ;  
  })

  // add event to next 
  document.querySelector("#next").addEventListener("click" , ()=>{
        let index = songs.indexOf( currentsong.src.split("/").slice(-1) [0])
        if(index < songs.length-1){
          playmusic(songs[index+1])
        }
   
     
     
  })

 // add event to previous 
  document.querySelector("#previous").addEventListener("click" , ()=>{
     let index = songs.indexOf( currentsong.src.split("/").slice(-1) [0])
        if(index>0){
          playmusic(songs[index-1])
        }
     
  })




}

main()

 function createCard( imgSrc ,   head , para){
  let html =  ` <div class="card ">
                    <div class="play">
                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="44" height="44" color="#7CFC00" fill="none">
                       <circle cx="12" cy="12" r="10" stroke="#7CFC00" stroke-width="1.5" />
                       <path d="M9.5 11.1998V12.8002C9.5 14.3195 9.5 15.0791 9.95576 15.3862C10.4115 15.6932 11.0348 15.3535 12.2815 14.6741L13.7497 13.8738C15.2499 13.0562 16 12.6474 16 12C16 11.3526 15.2499 10.9438 13.7497 10.1262L12.2815 9.32594C11.0348 8.6465 10.4115 8.30678 9.95576 8.61382C9.5 8.92086 9.5 9.6805 9.5 11.1998Z" fill="#7CFC00" />
                        </svg>    
                    </div>
                    <img src="${imgSrc}" alt="">
                    <h2>${head}</h2>
                    <p> ${para}</p>
                </div>  `
      document.querySelector(".cardContainer").innerHTML =  document.querySelector(".cardContainer").innerHTML+html;
    
 }


 createCard("https://i.scdn.co/image/ab67616d0000b273bd7e1592d75a9ad8d211debd" , "Happy hits!" , "Hits to boost your mood and fill you with happiness!");
 createCard("https://w0.peakpx.com/wallpaper/234/636/HD-wallpaper-sidhu-moose-wala-tattoo-black-and-white-tattoo-sidhu-moose-wala-thumbnail.jpg" , "Happy hits!" , "Hits to boost your mood and fill you with happiness!");

 createCard("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxvqQdXw0Yz4mugojF_rkKQDgXcQ7cePVMZw&s" , "Happy hits!" , "Hits to boost your mood and fill you with happiness!");

 
 createCard("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxuqrgeEhaJkARqE2UavkEuz5OW6dxZ8k1uQ&s" , "Happy hits!" , "Hits to boost your mood and fill you with happiness!");

 

createCard("https://i.scdn.co/image/ab67616d0000b273bd7e1592d75a9ad8d211debd" , "Happy hits!" , "Hits to boost your mood and fill you with happiness!");



createCard("https://i.scdn.co/image/ab67616d0000b273bd7e1592d75a9ad8d211debd" , "Happy hits!" , "Hits to boost your mood and fill you with happiness!");





 


