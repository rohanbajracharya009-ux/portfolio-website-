document.addEventListener("DOMContentLoaded", () => {
    const links = document.querySelectorAll("nav a");
    const container = document.querySelector(".container");

    links.forEach(link => {
        link.addEventListener("click", (e) => {
            // Only intercept internal links
            if (link.hostname === window.location.hostname && link.getAttribute("href") && !link.getAttribute("href").startsWith("#")) {
                e.preventDefault();
                const targetUrl = link.href;
                
                // Add shut-down class to trigger exit animation
                container.classList.add("shut-down");
                
                // Wait for animation to finish before navigating
                setTimeout(() => {
                    window.location.href = targetUrl;
                }, 300); // Matches CSS animation duration (0.3s)
            }
        });
    });
});
