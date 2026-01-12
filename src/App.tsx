import { Link } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> | <Link to="/privacy">Privacy</Link>
      </nav>
      <h1 style={{
        color: 'darkred',
        fontWeight: 'bold',
        fontFamily: 'Courier',
        fontSize: '36px'
      }}>
        My New GH-300 live agents
      </h1>
      <img src="https://picsum.photos/seed/seattle/800/400" alt="Seattle Skyline" />
    </>
  )
}

export default App;
