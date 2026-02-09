// PlanetInfo.jsx - Ortak component
import styles from './PlanetInfo.module.css';

export default function PlanetInfo({ 
  name, 
  description, 
  distance, 
  travelTime 
}) {
  return (
    <div className={styles.planetInfo}>
      <h1 className={styles.title}>{name}</h1>
      <p className={styles.description}>{description}</p>
      
      <div className={styles.divider}></div>
      
      <div className={styles.stats}>
        <div className={styles.statItem}>
          <div className={styles.statLabel}>AVG. DISTANCE</div>
          <div className={styles.statValue}>{distance}</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statLabel}>EST. TRAVEL TIME</div>
          <div className={styles.statValue}>{travelTime}</div>
        </div>
      </div>
    </div>
  );
}