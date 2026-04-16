import foto from "../assets/Foto.png";

export default function Sobre() {
  return (
    <section id="sobre">
      <h2>Sobre Mim</h2>
      <img src={foto} alt="Foto de Edinan Pereira" width="150" />
      <p>Sou um desenvolvedor iniciante focado em HTML, CSS e JavaScript.</p>
    </section>
  );
}