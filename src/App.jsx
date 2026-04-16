import Header from "./components/Header";
import Sobre from "./components/Sobre";
import Projetos from "./components/Projetos";

function App() {
  return (
    <>
      <Header />
      <main>
        <Sobre />
        <Projetos />
      </main>
      <footer>
        <p>© 2026 - Edinan Pereira</p>
      </footer>
    </>
  );
}

export default App;