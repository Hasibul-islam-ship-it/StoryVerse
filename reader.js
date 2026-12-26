// @ts-nocheck
var params = new URLSearchParams(window.location.search);
var currentId = parseInt(params.get("id")) || 1;
function loadStory(){
var s = null;
for(var i=0;i<ALL_STORIES.length;i++){
if(ALL_STORIES[i].id==currentId){s=ALL_STORIES[i];}
}
if(!s){return;}
document.getElementById("rImg").src = s.img;
document.getElementById("rTitle").innerText = s.title;
document.getElementById("rMeta").innerText = "By " + s.author + " | " + s.cat + " | " + s.time;
document.getElementById("rText").innerText = s.text;
}
function goHome(){window.location.href="index.html";}
function prevStory(){if(currentId>1){window.location.href="reader.html?id="+(currentId-1);}}
function nextStory(){if(currentId<ALL_STORIES.length){window.location.href="reader.html?id="+(currentId+1);}}
function toggleBookmark(){
if(localStorage.getItem("bm_"+currentId)){
localStorage.removeItem("bm_"+currentId);
document.getElementById("bmBtn").innerText="Bookmark";
}else{
localStorage.setItem("bm_"+currentId,"1");
document.getElementById("bmBtn").innerText="Bookmarked";
}
}
loadStory();