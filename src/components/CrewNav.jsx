import { NavLink } from "react-router-dom";
import styles from "./CrewNav.module.css";

export default function CrewNav() {
  return (
    <nav className={styles.nav}>
      <NavLink to="commander" />
      <NavLink to="specialist" />
      <NavLink to="pilot" />
      <NavLink to="engineer" />
    </nav>
  );
}
