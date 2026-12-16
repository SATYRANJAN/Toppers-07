
const dropdowns = document.querySelectorAll(".custom-dropdown");

dropdowns.forEach(dropdown => {

    const button = dropdown.querySelector(".dropdown-btn");
    const selected = dropdown.querySelector(".selected");
    const options = dropdown.querySelectorAll(".option");

    // Open / close dropdown
    button.addEventListener("click", () => {

        dropdowns.forEach(item => {
            if (item !== dropdown) {
                item.querySelector(".dropdown-options").classList.remove("show");
            }
        });

        dropdown.querySelector(".dropdown-options").classList.toggle("show");
    });

    // Select an option
    options.forEach(option => {

        option.addEventListener("click", () => {

            selected.textContent = option.textContent;

            dropdown.querySelector(".dropdown-options").classList.remove("show");

        });

    });

});

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {

    if (!e.target.closest(".custom-dropdown")) {
        dropdowns.forEach(dropdown => {
            dropdown.querySelector(".dropdown-options").classList.remove("show");
        });
    }

});
