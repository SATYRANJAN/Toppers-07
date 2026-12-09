const dropdowns = document.querySelectorAll(".custom-dropdown");

dropdowns.forEach(dropdown => {

    const btn = dropdown.querySelector(".dropdown-btn");
    const options = dropdown.querySelector(".dropdown-options");
    const selected = dropdown.querySelector(".selected");
    const items = dropdown.querySelectorAll(".option");

    btn.addEventListener("click", () => {
        options.classList.toggle("show");
    });

    items.forEach(item => {
        item.addEventListener("click", () => {

            selected.textContent = item.textContent;

            options.classList.remove("show");
        });


        const stored = (item.textContent)
        console.log(stored)

        if (stored == "Class 9" == "Hindi") {
            console.log("yes")
            
        }

        
    });




});


