function setupThemeToggle() {
	const themeToggle = document.querySelector(".theme-toggle");
	const root = document.documentElement;
	// GitHub Copilot in VS Code assisted with saving and restoring the theme preference across pages.
	const savedTheme = localStorage.getItem("portfolio-theme");
	const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
	const isDark = savedTheme === "dark" || (savedTheme !== "light" && prefersDark);

	root.dataset.theme = isDark ? "dark" : "light";
	themeToggle.setAttribute("aria-pressed", String(isDark));
	themeToggle.textContent = `Dark mode: ${isDark ? "On" : "Off"}`;
	themeToggle.addEventListener("click", () => {
		const enableDarkMode = root.dataset.theme !== "dark";
		root.dataset.theme = enableDarkMode ? "dark" : "light";
		themeToggle.setAttribute("aria-pressed", String(enableDarkMode));
		themeToggle.textContent = `Dark mode: ${enableDarkMode ? "On" : "Off"}`;
		localStorage.setItem("portfolio-theme", root.dataset.theme);
	});
}

function setupScrollReveal() {
	window.ScrollReveal().reveal("#home h1, #home p, #home img, #about, #projects, #contact, .experience-grid article, .project-preview, .project-detail", {
		distance: "18px",
		duration: 600,
		interval: 150,
		origin: "bottom",
		reset: true
	});
}

setupThemeToggle();
setupScrollReveal();
