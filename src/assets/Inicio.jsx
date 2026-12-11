import { useState } from 'react';
import { Link } from 'react-router-dom';
import { leerDatos } from './datos';
function Inicio() {
  const hoy = new Date().toLocaleDateString('es-MX');
  const [habitos] = useState([
    {id: 1, nombre: 'Reciclar'},
    {id: 2, nombre: 'Ahorrar agua'},
    {id: 3, nombre: 'Usar transporte público'},
    {id: 4, nombre: 'Reducir plástico'},
    {id: 5, nombre: 'Plantar árboles'},
    {id: 6, nombre: 'Consumir productos locales'}
  ]);
  const [completados, setCompletados] = useState(leerDatos('habitos-' + hoy));
  function guardarHabitos(nuevos) {
    setCompletados(nuevos);
    localStorage.setItem('habitos-' + hoy, JSON.stringify(nuevos));
    let dias = leerDatos('ecotrackDias');
    if (nuevos.length === 6) {
      if (!dias.includes(hoy)) dias.push(hoy);
    } else {
      dias = dias.filter((dia) => dia !== hoy);
    }
    localStorage.setItem('ecotrackDias', JSON.stringify(dias));
  }
  function completarHabito(id) {
    if (completados.includes(id)) {
      guardarHabitos(completados.filter((habito) => habito !== id));
    } else {
      guardarHabitos([...completados, id]);
    }
  }
  function reiniciar() { guardarHabitos([]); }
  return (
    <main>
      <h1>Bienvenido a EcoTrack</h1>
      <p>Pequeñas acciones pueden ayudar a cuidar el planeta.</p>
      <h2>Mis hábitos diarios</h2>
      <div>{habitos.map((habito) => (
        <p className='habito' key={habito.id}><label>
          <input type='checkbox' checked={completados.includes(habito.id)} onChange={() => completarHabito(habito.id)} />
          {habito.nombre}
        </label></p>
      ))}</div>
      <p>Hábitos completados: {completados.length} de 6</p>
      <progress value={completados.length} max='6'></progress>
      <p>Progreso: {Math.round(completados.length / 6 * 100)}%</p>
      {completados.length === 6 && <p className='mensaje'>¡Felicidades! Completaste todos tus hábitos de hoy.</p>}
      <button onClick={reiniciar}>Reiniciar</button>
      <Link to='/racha' className='boton'>Ver mi racha</Link>
      <div className='consejo'><h3>Consejo ecológico</h3><p>Utiliza una botella reutilizable para reducir el plástico.</p></div>
    </main>
  )
}
export default Inicio;
