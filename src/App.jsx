import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './assets/Header';
import Inicio from './assets/Inicio';
import Racha from './assets/Racha';
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Inicio />} />
        <Route path='/racha' element={<Racha />} />
      </Routes>
    </BrowserRouter>
  )
}
export default App;
