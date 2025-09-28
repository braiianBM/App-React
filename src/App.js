import logo from './logo.svg';
import './App.css';

import ListaTareas from './components/listaTareas';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <ListaTareas />

      </header>
    </div>
  );
}

export default App;
