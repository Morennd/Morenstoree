import Products from "./pages/Products";

function App(){
  return(
    <div style={{background: "#5e0808", color:"white", minHeight:"100vh", padding: 20}}>
      <h1 style={{color:"rgba(41, 139, 17, 0.9)"}}>Morenstore</h1>
      <Products />
    </div>
  );
}

export default App;