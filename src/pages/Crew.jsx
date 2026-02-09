import React from 'react'
import PageNav from '../components/PageNav.jsx'
import { Outlet } from 'react-router-dom'
import styles from "./Crew.module.css";
import CrewNav from '../components/CrewNav.jsx';
  

export default function Crew() {
  return (
    <div className={styles.crew}>
      <PageNav />

      <div className={styles.content}>
        {/* SOL TARAF */}
        <div className={styles.left}>
          <h2>
            <span>02</span> Meet your crew
          </h2>

          <Outlet />

          {/* DOT NAV – ALTTA */}
          <CrewNav />
        </div>

        {/* SAĞ TARAF */}
        <div className={styles.right}>
          <Outlet context={{ imageOnly: true }} />
        </div>
      </div>
    </div>
  );
}