import { useState } from "react"

function ControleNota() {
  const [nome, setNome] = useState("")
  const [nota, setNota] = useState("")

  return (
    <div>
      <input 
        type="texto" 
        placeholder="Nome do aluno" 
        value={nome} 
        onChange={(e) => setNome(e.target.value)} 
      />
      <input 
        type="numero" 
        placeholder="Nota" 
        value={nota} 
        onChange={(e) => setNota(e.target.value)} 
      />
      {nome && nota && (
        <p>
          {nome} - {nota >= 7 ? "Aprovado" : "Reprovado"}
        </p>
      )}
    </div>
  )
}
export default ControleNota;