import { PaletteIcon } from "lucide-react";
import THEMES from "../constants/index.js";
import { useThemeStore } from "../store/useThemeStore.js";
const ThemeSelector = () => {
    const { theme, setTheme } = useThemeStore();
    console.log(theme);
    return (
        <div className="dropdown dropdown-end">
            <button tabIndex={0} className="btn btn-ghost btn-cicle">
                <PaletteIcon className="size-5" />
            </button>
            <div
                tabIndex={0}
                className=" dropdown-content mt-2 shadow-2xl p-1 bg-base-200 backdrop-blur-lg rounded-2xl w-56 border border-base-content/10"
            >
                {THEMES.map((themes) => (
                    <button
                    key={themes.name}
                    className={`w-full px-4 py-2 mt-1 first:mt-0 cursor-pointer rounded-xl flex items-center gap-3 transition-colors ${
                        theme === themes.name ? "ring-2 ring-primary" : ""
                    }`}
                    style={{
                        background: `linear-gradient(135deg, ${themes.colors[0]}, ${themes.colors[1]}, ${themes.colors[2]})`
                    }}
                    onClick={()=>setTheme(themes.name)}
                    >
                        <PaletteIcon className="size-4 text-white" style={{color:themes.name==='dark'?'white':'black'}} />
                        <span className="capitalize" style={{color:themes.name==='dark'?'white':'black'}}>{themes.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};
export default ThemeSelector;
