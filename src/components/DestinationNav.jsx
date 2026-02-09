// DestinationNav.jsx
import { NavLink } from 'react-router-dom';
import styles from './DestinationNav.module.css';

export default function DestinationNav({ setSelectedPlanet }) {
  const handlePlanetClick = (planet) => {
    setSelectedPlanet(planet);
  };

  return (
    <nav className={styles.nav}>
      <ul className={styles.list}>
        <li>
          <NavLink 
            to="" 
            end
            className={({ isActive }) => 
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            onClick={() => handlePlanetClick('moon')}
          >
            Moon
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="mars"
            className={({ isActive }) => 
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            onClick={() => handlePlanetClick('mars')}
          >
            Mars
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="europa"
            className={({ isActive }) => 
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            onClick={() => handlePlanetClick('europa')}
          >
            Europa
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="titan"
            className={({ isActive }) => 
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
            onClick={() => handlePlanetClick('titan')}
          >
            Titan
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}