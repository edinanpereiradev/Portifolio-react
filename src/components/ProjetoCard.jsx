export default function ProjetoCard({ projeto }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      borderRadius: "8px",
      width: "300px"
    }}>
      <h3>{projeto.nome}</h3>
      <p>{projeto.descricao}</p>
      <a href={projeto.link} target="_blank">Ver projeto</a>
    </div>
  );
}