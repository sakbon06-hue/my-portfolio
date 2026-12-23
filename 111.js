// Type your information between the ""
const myInfo = {
    name: "", // Full name
    age: "", // Age
    birthday: "", // Date of birth
    birthplace: "", // Place of birth
    nationality: "", // Nationality
    address: "", // Current address
    school: "", // School or university
    major: "", // Major
    family: "", // Family and life
    previousEducation: "", // Previous education
    hobbies: "", // Hobbies
    dream: "" // Dream
};

// Put your information on the page
document.querySelectorAll("[data-info]").forEach(function(element) {
    const value = myInfo[element.dataset.info];
    if (value) element.textContent = value;
});

// Year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// Phone menu
const menu = document.querySelector(".menu");
document.querySelector(".menu-btn").addEventListener("click", function() {
    menu.classList.toggle("open");
});
menu.addEventListener("click", function() {
    menu.classList.remove("open");
});

// Highlight the menu item for the section on screen
const links = document.querySelectorAll(".menu a");
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            links.forEach(function(link) {
                link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
            });
        }
    });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section[id]").forEach(function(s) {
    observer.observe(s);
});