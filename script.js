const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

const navLinks = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("main section");


// MENU MOBILE
menuButton.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuButton.textContent = isOpen ? "×" : "☰";

    menuButton.setAttribute("aria-expanded", isOpen);
});


// FERMER LE MENU APRÈS UN CLIC
navLinks.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuButton.textContent = "☰";

        menuButton.setAttribute("aria-expanded", false);

    });

});


// ANIMATION AU SCROLL
const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },

    {
        threshold: 0.12
    }

);


document
    .querySelectorAll(".reveal")
    .forEach(element => {

        observer.observe(element);

    });


// NAVIGATION ACTIVE
const sectionObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {
                    link.classList.remove("active");
                });


                const activeLink =
                    document.querySelector(
                        `.nav a[href="#${entry.target.id}"]`
                    );


                if (activeLink) {
                    activeLink.classList.add("active");
                }

            }

        });

    },

    {
        rootMargin: "-35% 0px -55% 0px"
    }

);


sections.forEach(section => {

    sectionObserver.observe(section);

});