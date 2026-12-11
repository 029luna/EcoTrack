import { Link } from 'react-router-dom';
import { leerDatos } from './datos';
import './Racha.css';
function Racha() {
  const dias = leerDatos('ecotrackDias');
  let racha = 0;
  let fecha = new Date();
  if (!dias.includes(fecha.toLocaleDateString('es-MX'))) fecha.setDate(fecha.getDate() - 1);
  while (racha < dias.length && dias.includes(fecha.toLocaleDateString('es-MX'))) {
    racha++;
    fecha.setDate(fecha.getDate() - 1);
  }
  const semana = [];
  for (let i = 6; i >= 0; i--) {
    let dia = new Date();
    dia.setDate(dia.getDate() - i);
    semana.push({nombre: dia.toLocaleDateString('es-MX', {weekday: 'short'}), fecha: dia.toLocaleDateString('es-MX')});
  }
  return (
    <main className='paginaRacha'>
      <h1>Mi racha</h1>
      <div className='tarjetaRacha'><span className='fuego'>🔥</span><h2>{racha} {racha === 1 ? 'día' : 'días'}</h2><p>¡Sigue cuidando el planeta todos los días!</p></div>
      <h2>Últimos 7 días</h2>
      <div className='semana'>{semana.map((dia) => (
        <div className='dia' key={dia.fecha}><p>{dia.nombre}</p><div className={dias.includes(dia.fecha) ? 'diaCompleto' : 'diaPendiente'}>{dias.includes(dia.fecha) ? '✓' : '-'}</div></div>
      ))}</div>
      <p>Total de días completados: {dias.length}</p>
      <Link to='/' className='boton'>Volver al inicio</Link>
    </main>
  )
}
export default Racha;
