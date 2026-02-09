// PageNav.jsx
import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './PageNav.module.css'

export default function PageNav() {
  return (
    <nav className={styles.nav}>
      <img src="/shared/logo.svg" alt="logo" className={styles.logo} />
      <div className={styles.line}></div>
      <div className={styles.menuWrapper}>
        <ul className={styles.menu}>
          <li className={styles.navItem}>
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? styles.activeLink : ''
              }
            >
              <span>00</span>Home
            </NavLink>
          </li>
          <li className={styles.navItem}>
            <NavLink 
              to="/destination" 
              className={({ isActive }) => 
                isActive ? styles.activeLink : ''
              }
            >
              <span>01</span>Destination
            </NavLink>
          </li>
          <li className={styles.navItem}>
            <NavLink 
              to="/crew" 
              className={({ isActive }) => 
                isActive ? styles.activeLink : ''
              }
            >
              <span>02</span>Crew
            </NavLink>
          </li>
          <li className={styles.navItem}>
            <NavLink 
              to="/technology" 
              className={({ isActive }) => 
                isActive ? styles.activeLink : ''
              }
            >
              <span>03</span>Technology
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  )
}