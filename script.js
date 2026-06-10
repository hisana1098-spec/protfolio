// Dark Mode Toggle

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    themeToggle.textContent =
        document.body.classList.contains("dark")
            ? "☀️"
            : "🌙";
});

// Back To Top Button

const toTop = document.getElementById("to-top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        toTop.style.display = "block";
    } else {
        toTop.style.display = "none";
    }
});

toTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Reveal Animation

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }

        });

    },
    {
        threshold: 0.1
    }
);

reveals.forEach(item => observer.observe(item));const filterBtns =
document.querySelectorAll(".filter-btn");

const projectCards =
document.querySelectorAll(".project-card");

const count =
document.getElementById("project-count");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        filterBtns.forEach(b =>
            b.classList.remove("active")
        );

        btn.classList.add("active");

        const filter =
        btn.dataset.filter;

        let visible = 0;

        projectCards.forEach(card => {

            const category =
            card.dataset.category;

            if(
                filter === "all" ||
                category === filter
            ){
                card.classList.remove(
                    "project-hidden"
                );
                visible++;
            }
            else{
                card.classList.add(
                    "project-hidden"
                );
            }
        });

        count.textContent =
        `Showing ${visible} Projects`;

    });

});