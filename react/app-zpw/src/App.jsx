import './App.css'

function App() {
  const imie = "Baltazar";
  const rok = new Date().getFullYear();

  return (
    <div>
      <h1>Moja pierwsza aplikacja w react</h1>
      <p>Cześć {imie}</p>
      <p>Mamy roc: {rok}</p>
      <p>2 + 2 = {2+2}</p>
      <p></p>
    </div>
  )
}

export default App

