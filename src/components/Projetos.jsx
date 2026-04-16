import ProjetoCard from "./ProjetoCard";

export default function Projetos() {
  const projetos = [
    {
      nome: "Projeto 1",
      descricao: "Sistema de cadastro simples",
      link: "#"
    },
    {
      nome: "Projeto 2",
      descricao: "Landing page responsiva",
      link: "#"
    },
    {
      nome: "Projeto 3",
      descricao: "Aplicação com JavaScript",
      link: "#"
    }
  ];

  return (
    <section id="projetos">
      <h2>Meus Projetos</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {projetos.map((projeto, index) => (
          <ProjetoCard key={index} projeto={projeto} />
        ))}
      </div>
    </section>
  );
}