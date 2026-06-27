import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from "./components/header";
import Footer from "./components/footer";
import Home from "./pages/Home";
import Completed from "./pages/Completed";
import Settings from "./pages/Settings";
import { useTheme } from './context/ThemeContext'; // ← NAYA
 
const App = () => {
  const { theme, colors } = useTheme(); // ← NAYA: context se lo
 
  return (
    <BrowserRouter>
      {/* Poori app ka background theme ke hisaab se */}
      <div style={{
        minHeight: "100vh",           // poori screen height
        background: colors.background, // light: white, dark: #1a1a2e
        color: colors.text,           // light: black, dark: white
        transition: "all 0.3s ease"   // smooth transition
      }}>
        <Header />
 
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/completed" element={<Completed />} />
          <Route path="/settings"  element={<Settings />} />
        </Routes>
 
        <Footer />
      </div>
    </BrowserRouter>
  );
};
 
export default App;