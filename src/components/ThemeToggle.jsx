import { Sun, Moon } from "lucide-react";
import { useState } from "react";
import { cn } from '@/lib/utils';

export const ThemeToggle = () => {
    // index.html sets the starting theme before the page renders
    const [isDarkMode, setIsDarkMode] = useState(
        () => document.documentElement.classList.contains("dark")
    );

    const toggleTheme = () => {
        const nextIsDark = !isDarkMode;
        document.documentElement.classList.toggle("dark", nextIsDark);
        localStorage.setItem("theme-choice", nextIsDark ? "dark" : "light");
        setIsDarkMode(nextIsDark);
    };

    return (
    <button onClick={toggleTheme} className = {cn(
        "fixed max-sm:hidden top-5 right-5 z-50 p-2 rounded-full transition-colors duration-300",
        "focus:outlin-hidden"
        )}
    > 
        
        {isDarkMode ? ( 
            <Sun className="h-6 w-6 text-yellow-300"/> 
        ) : (
            <Moon className="h-6 w-6 text-blue-900"/> 
        )}
    </button>
    );
};