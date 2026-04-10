import { useState } from 'react';
import '../styles/Nav.css';

/**
 * Lab 6 - Collapsible navigation z hamburger menu.
 * Mobile-first: na małych ekranach menu ukryte, otwiera się przyciskiem.
 * Od 768px (tablet+) menu zawsze widoczne, hamburger ukryty (CSS).
 */
export const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(prev => !prev);

  const menuClass = `nav__menu ${isOpen ? 'nav__menu--open' : ''}`.trim();

  return (
    <nav className='nav' aria-label='Główna nawigacja'>
      <div className='nav__logo'>TodoApp</div>

      <button
        type='button'
        className='nav__hamburger'
        onClick={handleToggle}
        aria-label={isOpen ? 'Zamknij menu' : 'Otwórz menu'}
        aria-expanded={isOpen}
        aria-controls='primary-menu'
      >
        <span /><span /><span />
      </button>

      <ul id='primary-menu' className={menuClass}>
        <li><a href='#tasks'>Zadania</a></li>
        <li><a href='#categories'>Kategorie</a></li>
        <li><a href='#profile'>Profil</a></li>
      </ul>
    </nav>
  );
};

export default Nav;
