// Destination.jsx

import { useState } from 'react';
import DestinationNav from '../components/DestinationNav';
import styles from './Destination.module.css';
import { Outlet } from 'react-router-dom';

export default function Destination() {
    const [selectedPlanet, setSelectedPlanet] = useState('moon');
    const planetImage = `/destination/image-${selectedPlanet}.png`;

  
  return (
    <div className={styles.destinationContainer}>
      <div className={styles.content}>
        {/* SOL TARAF */}
        <div className={styles.leftSide}>
          <h2 className={styles.pageTitle}>
            <span>01</span> Pick your destination
          </h2>
          <img 
            src={planetImage} 
            alt={selectedPlanet} 
            className={styles.planetImage}
          />
        </div>
        
        {/* SAĞ TARAF */}
        <div className={styles.rightSide}>
          <DestinationNav  
            setSelectedPlanet={setSelectedPlanet}/>
          <Outlet  />
        </div>
      </div>
    </div>
  )
}