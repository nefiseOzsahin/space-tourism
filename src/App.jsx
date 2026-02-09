

import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import Destination from './pages/Destination.jsx';
import Crew from './pages/Crew.jsx';
import Technology from './pages/Technology.jsx';
import PageNav from './components/PageNav.jsx';
import Moon from './pages/Moon.jsx';
import Mars from './pages/Mars.jsx';
import Europa from './pages/Europa.jsx';
import Titan from './pages/Titan.jsx';  
import Engineer from './pages/Engineer.jsx';
import Commander from './pages/Commander.jsx';
import Specialist from './pages/Specialist.jsx';
import Pilot from './pages/Pilot.jsx';

function App() {


  return (
 <BrowserRouter>
 <PageNav></PageNav>
 <Routes>
    <Route index element={<HomePage />} />
    <Route path='destination' element={<Destination></Destination>}>
    
      <Route index element={<Moon />} />
      <Route path='moon' element={<Moon />}></Route>
      <Route path='mars' element={<Mars></Mars>}></Route>
      <Route path='europa' element={<Europa></Europa>}></Route>
      <Route path='titan' element={<Titan></Titan>}></Route>
     
    </Route>
    <Route path='crew' element={<Crew></Crew>}>
      <Route index element={<Engineer />} />
      <Route path='engineer' element={<Engineer></Engineer>}></Route>
      <Route path='commander' element={<Commander></Commander>}></Route>
      <Route path='specialist' element={<Specialist></Specialist>}></Route>
      <Route path='pilot' element={<Pilot></Pilot>}></Route>
    </Route>
    <Route path='technology' element={<Technology></Technology  >}></Route>
   
 </Routes>
 </BrowserRouter>
  )
}

export default App
