const animatedElements = [...document.querySelectorAll("[data-animate]")];

requestAnimationFrame(() => {
    animatedElements.forEach((element, index) => {
        window.setTimeout(() => {
            element.classList.add("is-visible");
        }, index * 120);
    });
});

const yearInput = document.querySelector("#year");
if (yearInput && !yearInput.value) {
    const maxYear = yearInput.getAttribute("max");
    yearInput.placeholder = maxYear ? `For example ${maxYear}` : "Enter year";
}
