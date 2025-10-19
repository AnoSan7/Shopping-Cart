import Navbar from './components/Navbar.jsx';
import Homepage from './pages/Homepage.jsx';
import ProductPage from './pages/ProductPage.jsx';
import {Routes, Route } from 'react-router-dom';
import { useThemeStore } from './store/useThemeStore.js';
import {Toaster} from 'react-hot-toast'
const App=()=>{
    const { theme } = useThemeStore();
    return(
        <div className={`min-h-screen bg-base-200 transition-colors duration-300 ease-in-out`} data-theme={theme}>
            <Navbar />
            <Routes>
                <Route path="/" element={<Homepage />} />
                <Route path="/api/products/:id" element={<ProductPage />} />
            </Routes>
            <Toaster />
        </div>
    )
}

export default App