
document.getElementById("startBtn").addEventListener("click", (( )=> { window.location.href ="welcome.html";}))

document.getElementById("nextBtn").addEventListener("click",() => {
    const name =document.getElementById("name").value;

if(name.trim() ===""){
    alert("please enter your name ");
    name
}
localStorage.setItem("userName",name)
window.location.href="track.html"
});
