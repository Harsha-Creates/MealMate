// MealMate Global Theme

(function () {

    // Load saved theme
    const savedTheme = localStorage.getItem("mealmate-theme") || "light";

    document.documentElement.setAttribute("data-theme", savedTheme);

    document.addEventListener("DOMContentLoaded", function () {

        // Create theme button
        const button = document.createElement("button");

        button.id = "theme-toggle";
        button.type = "button";

        document.body.appendChild(button);

        // Update icon
        function updateButton() {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            button.textContent = currentTheme === "dark" ? "☀️" : "🌙";

            button.title = currentTheme === "dark"
                ? "Switch to Light Mode"
                : "Switch to Dark Mode";

            button.setAttribute("aria-label", button.title);
        }

        updateButton();

        // Toggle theme
        button.addEventListener("click", function () {

            const currentTheme =
                document.documentElement.getAttribute("data-theme");

            const newTheme =
                currentTheme === "dark" ? "light" : "dark";

            document.documentElement.setAttribute("data-theme", newTheme);

            localStorage.setItem("mealmate-theme", newTheme);

            updateButton();

        });

    });

})();