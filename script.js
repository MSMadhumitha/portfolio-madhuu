/* ===========================
   Mobile Menu & Smooth Scroll
=========================== */

const menuToggle = document.getElementById("menu-toggle");
const navList = document.getElementById("nav-links");
const navLinks = document.querySelectorAll("nav ul li a");

if (menuToggle && navList) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navList.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
        if (navList) {
            navList.classList.remove("open");
        }
        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
});

/* ===========================
   Navbar Shadow on Scroll
=========================== */

window.addEventListener("scroll", function () {
    const header = document.querySelector("header");
    if (!header) return;
    header.style.boxShadow = window.scrollY > 50 ? "0 5px 20px rgba(0,0,0,.4)" : "none";
});

/* ===========================
   Scroll Reveal Animation
=========================== */

const sections = document.querySelectorAll("section");

const reveal = () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        if (top < window.innerHeight - 80) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0px)";
        }
    });
};

sections.forEach((section, idx) => {
    if (idx === 0) return;
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "0.9s";
});

window.addEventListener("scroll", reveal);
reveal();

/* ===========================
   Scroll To Top Button
=========================== */

const topBtn = document.createElement("button");
topBtn.innerHTML = "↑";
document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.right = "25px";
topBtn.style.bottom = "25px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#38bdf8";
topBtn.style.color = "#0f172a";
topBtn.style.fontSize = "22px";
topBtn.style.fontWeight = "700";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";
topBtn.style.boxShadow = "0 0 15px rgba(56,189,248,.6)";

window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ===========================
   Active Navigation Link
=========================== */

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

/* ===========================
   Typing Animation
=========================== */

if (typeof Typed !== "undefined" && document.querySelector(".typing")) {
    new Typed(".typing", {
        strings: [
            "Aspiring Software Engineer",
            "Web Developer",
            "C++ & Java Programmer",
            "Problem Solver"
        ],
        typeSpeed: 70,
        backSpeed: 40,
        backDelay: 1500,
        loop: true
    });
}

/* ===========================
   Cursor Glow
=========================== */

const glow = document.querySelector(".cursor-glow");

if (glow) {
    document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });
}
