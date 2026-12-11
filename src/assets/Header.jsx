import { Link } from 'react-router-dom';
function Header() {
  return (
    <header><nav>
      <h2>EcoTrack</h2>
      <Link to='/'>Inicio</Link>
      <Link to='/racha'>Mi racha</Link>
    </nav></header>
  )
}
export default Header;
