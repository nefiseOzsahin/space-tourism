import PageNav from '../components/PageNav';
import styles from './HomePage.module.css'

export default function HomePage() {
  return (
    <div className={styles.homeContainer}>
 
      <div className={styles.content}>
        <div className={styles.text}>
          <h2>So, you want to travel to</h2>
          <h1>SPACE</h1>
          <p>
            Let’s face it; if you want to go to space, you might as well genuinely
            go to outer space and not hover kind of on the edge of it. Well sit
            back, and relax because we’ll give you a truly out of this world
            experience!
          </p>
        </div>
        <div className={styles.explore}>
          <span>EXPLORE</span>
        </div>
      </div>
    </div>
  );
}
