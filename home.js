"use strict";
const key="cf-v7-home-player",input=document.getElementById("playerId"),error=document.getElementById("error"),login=document.getElementById("login"),door=document.getElementById("door"),hint=document.getElementById("hint"),change=document.getElementById("change");
let confirmedId="";
try{input.value=sessionStorage.getItem(key)||""}catch(e){}
function confirmPlayer(e){CFAudio.unlock();CFAudio.scene("home");e.preventDefault();const id=input.value.trim();if(!id){error.textContent="請輸入玩家 ID";input.focus();return;}try{sessionStorage.setItem(key,id.slice(0,20))}catch(e){/* fallback via URL fragment */}confirmedId=id.slice(0,20);login.hidden=true;door.disabled=false;hint.hidden=false;change.hidden=false;door.focus({preventScroll:true});}
document.getElementById("confirmId").addEventListener("click",confirmPlayer);
document.getElementById("entry").addEventListener("submit",confirmPlayer);
input.addEventListener("keydown",e=>{if(e.key==="Enter")confirmPlayer(e)});
change.onclick=()=>{confirmedId="";door.disabled=true;hint.hidden=true;change.hidden=true;login.hidden=false;input.focus()};
door.onclick=()=>{if(confirmedId&&!door.disabled){door.disabled=true;CFAudio.effect("door");let stored=false;try{stored=sessionStorage.getItem(key)===confirmedId}catch(e){}setTimeout(()=>{location.href="game.html"+(stored?"":"#player="+encodeURIComponent(confirmedId))},320)}};

CFAudio.controls(document.querySelector(".welcome"));CFAudio.controls(document.querySelector("nav"));
