import { useState } from "react"

function Votacao() {
  const [opcaoA, setOpcaoA] = useState(0)
  const [opcaoB, setOpcaoB] = useState(0)
  const [opcaoC, setOpcaoC] = useState(0)

  return (
    <div>
      <button onClick={() => setOpcaoA(opcaoA + 1)}>Votar na opção A</button>
      <button onClick={() => setOpcaoB(opcaoB + 1)}>Votar na opção B</button>
      <button onClick={() => setOpcaoC(opcaoC + 1)}>Votar na opção C</button>
      <p>Opção A: {opcaoA} | Opção B: {opcaoB} | Opção C: {opcaoC}</p>
    </div>
  )
}
export default Votacao;
