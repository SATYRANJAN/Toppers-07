const notes = document.getElementById("my-notes");
const notes2 = document.getElementById("my-notes2")
const aboutus = document.getElementById("aboutus");

notes.addEventListener("click",()=>{
    window.location.href = "/notes"
    alert("Uploading Soon - Stay connacted")

})

notes2.addEventListener("click",()=>{
    window.location.href = "/notes"
})

aboutus.addEventListener("click",()=>{
    window.location.href = "/about"
})

