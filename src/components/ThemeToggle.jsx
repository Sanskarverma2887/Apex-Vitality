import React, { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/slice/themeSlice";

const ThemeToggle = () => {
  const theme = useSelector((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.remove(
      theme === "light" ? "dark" : "light"
    );
    document.documentElement.classList.add(theme);
    console.log(theme)
  }, [theme]);

  const dispatch = useDispatch();
  function handleTheme() {
    dispatch(toggleTheme());
  }

  return (
    <button onClick={handleTheme} className="cursor-pointer">
      {theme === "dark" ? (
        <Sun className="h-6 w-6 text-amber-400" />
      ) : (
        <Moon className="h-6 w-6 text-black " />
      )}
    </button>
  );
};

export default ThemeToggle;
