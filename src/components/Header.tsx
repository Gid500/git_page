import './Header.scss';
import { Link } from 'react-router-dom';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <nav className="header-nav">
        <div className="nav-left">
        </div>
        
        <ul className="nav-list">
          <li className="nav-item">
            <Link to="/">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/portfolio">Portfolio</Link>
          </li>
        </ul>

        <div className="nav-right">
          <button className="theme-toggle-button" onClick={toggleTheme}>
            {theme === 'dark' ? <FaSun size={24} /> : <FaMoon size={24} />}
          </button>
        </div>
      </nav>
    </>
  );
};

export default Header;
