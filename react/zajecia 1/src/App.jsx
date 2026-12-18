import './App.css'

function App() {
  const imie = "Baltazar";
  const rok = new Date().getFullYear();
  function nig(){
    alert("nig");
  }
  function nig2(x){
    alert(++x);
  }

  return (
    <div>
      <h1>Moja pierwsza aplikacja w react</h1>
      <p>Cześć {imie}</p>
      <p>Mamy roc: {rok}</p>
      <p>2 + 2 = {2+2}</p>
      <p></p>
      <hr/>
      <button onClick={nig}>ch</button>
      <button onClick={() => nig2(23)}>d</button>
    </div>
  )
}

export default App

