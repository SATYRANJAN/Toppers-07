const notes = document.getElementById("my-notes");
const notes2 = document.getElementById("my-notes2")

notes.addEventListener("click",()=>{
    window.location.href = "/notes"

})

notes2.addEventListener("click",()=>{
    window.location.href = "/notes"
})



document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
});
