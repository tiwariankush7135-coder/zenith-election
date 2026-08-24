const SUPABASE_URL =
    "https://rkxmtsspcobfttlsnlyq.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_-_HsiAOf1LDwYb_kFDEdbg_P8pAhXJB";
    const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    const savedTheme =
        localStorage.getItem("zenith-theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        themeToggle.textContent = "☀️ Light Mode";
    }

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        const isDark =
            document.body.classList.contains("dark");

        localStorage.setItem(
            "zenith-theme",
            isDark ? "dark" : "light"
        );

        themeToggle.textContent =
            isDark
            ? "☀️ Light Mode"
            : "🌙 Dark Mode";
    });
}