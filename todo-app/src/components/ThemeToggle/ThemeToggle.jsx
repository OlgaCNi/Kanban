import "./ThemeToggle.css";
import IconLightTheme from "../../assets/icon-light-theme.svg?react";
import IconDarkTheme from "../../assets/icon-dark-theme.svg?react";

function ThemeToggle({ theme, toggleTheme }) {
    return (
        <div className="themeToggle-container">
            <IconLightTheme />
            <div>
                <label className="switch">
                    <input
                        type="checkbox"
                        role="switch"
                        aria-label="Toggle dark theme"
                        checked={theme === "dark"}
                        onChange={toggleTheme}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                toggleTheme();
                            }
                        }}
                    />
                    <span className="slider round"></span>
                </label>
            </div>
            <IconDarkTheme />
        </div>
    )
}

export default ThemeToggle;