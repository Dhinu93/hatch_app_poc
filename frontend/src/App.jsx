import './App.css'
import { useTheme } from "./theme/ThemeContext.jsx";
import Card from "./components/card_component/card.jsx";
import Tile from "./components/tile_component/tile.jsx";
import "./components/card_component/card.css";


function App() {
  const { setTheme } = useTheme();

  return (
    <>
      <div className="
      min-h-screen 
      p-8
      transition-colors duration-300
      dark:text-white
    ">
        <div className="flex justify-center space-x-4 mb-12">
          <button
            onClick={() => setTheme("light")}
            className="px-6 py-2 rounded-full font-medium transition-all bg-white text-gray-900 border border-gray-200 hover:shadow-lg dark:bg-gray-700 dark:text-white dark:border-gray-600 active:scale-95"
          >
            ☀️ Light Mode
          </button>

          <button
            onClick={() => setTheme("dark")}
            className="px-6 py-2 rounded-full font-medium transition-all bg-gray-900 text-white hover:shadow-lg dark:bg-gray-200 dark:text-gray-900 active:scale-95"
          >
            🌙 Dark Mode
          </button>
        </div>

        <div className="max-w-7xl mx-auto space-y-16">
          {/* Main row of tiles as requested in screenshot */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <Tile title="Events" value="4" />
            <Tile title="Reports Ready" value="3" />
            <Tile title="Completion" value="75%" />
          </div>

          <div className="flex justify-center">
            <Card />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
