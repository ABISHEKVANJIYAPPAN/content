import './App.css';
import { useContext } from 'react';
import { ThemeContext } from './context/ThemeContext';
import Home from './components/Home';
import NavBar from './components/NavBar';

function App() {
  const userName = "AmyPo";
  const {theme} = useContext(ThemeContext);
  return (
    <div className={theme}>
      <NavBar userName={userName} />
      <Home />
    </div>
  );
}

export default App;
