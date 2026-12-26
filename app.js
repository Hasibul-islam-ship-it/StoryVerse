// @ts-nocheck
var currentCat = "All";
function renderStories(){
var q = document.getElementById("searchBox").value.toLowerCase();
var html = "";
for(var i=0;i<ALL_STORIES.length;i++){
var s = ALL_STORIES[i];
if(currentCat !== "All" && s.cat !== currentCat){continue;}
if(q && s.title.toLowerCase().indexOf(q)==-1){continue;}
html = html + "<div class='card'>";
html = html + "<img src='"+s.img+"'>";
html = html + "<div class='card-body'>";
html = html + "<h3>"+s.title+"</h3>";
html = html + "<p>By "+s.author+" | "+s.cat+" | "+s.time+"</p>";
html = html + "<p>"+s.desc+"</p>";
html = html + "<button onclick='openStory("+s.id+")'>Read Story</button>";
html = html + "</div></div>";
}
if(html==""){html="<p>No story found</p>";}
document.getElementById("storyList").innerHTML = html;
}
function setCat(c,btn){
currentCat = c;
var all = document.querySelectorAll(".cats button");
for(var i=0;i<all.length;i++){all[i].classList.remove("active");}
btn.classList.add("active");
renderStories();
}
function openStory(id){
window.location.href = "reader.html?id=" + id;
}
function toggleTheme(){
document.body.classList.toggle("dark");
}
renderStories();
