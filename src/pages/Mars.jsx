// Moon.jsx - PlanetInfo kullanarak
import PlanetInfo from '../components/PlanetInfo';

export default function Mars() {
  return (
    <PlanetInfo
      name="MARS"
      description="Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!"
      distance="225 mil. km"
      travelTime="9 months"
    />
  );
}