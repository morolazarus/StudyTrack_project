
const navbar = `
<nav class="navbar">

    <a href="index.html" class="logo">
    <span class="logo-icon">
        <img src="https://cdn-icons-png.flaticon.com/128/6016/6016293.png"
             alt="StudyTrack">
    </span>
    <span class="logo-name">StudyTrack</span>
</a>
    <button class="menu-toggle" id="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">
        ☰
    </button>

    <div class="nav-menu" id="nav-menu">

        <div class="nav-links">
            <a href="index.html">Home</a>
            <a href="index.html#features">Features</a>
            <a href="about.html">About</a>
        </div>

        <div class="nav-buttons">
            <a href="auth.html" class="sign-in">Sign In</a>
            <a href="auth.html" class="get-started">Get Started</a>
        </div>

    </div>

</nav>
`;

document.getElementById("navbar").innerHTML = navbar;

// Mobile menu functionality
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = isOpen ? "&times;" : "☰";
});
