import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';
import styles from './Header.module.css';

const links = [
  ['/', 'Home'], ['/projects', 'Projects'], ['/gallery', 'Gallery'],
  ['/guestbook', 'Guestbook'], ['/contact', 'Contact'], ['/resources', 'Resources']
];

const Header = () => {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <nav className={styles.navbar}>
      <h2>John Carlo Buguina | APC</h2>
      <div className={styles.links}>
        {links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
          {state.darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </nav>
  );
};

export default Header;
