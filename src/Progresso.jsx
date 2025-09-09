import { useState } from "react"

function Progresso() {
  const [progresso, setProgresso] = useState(0)

  const aumentar = () => setProgresso((p) => Math.min(p + 10, 100))
  const diminuir = () => setProgresso((p) => Math.max(p - 10, 0))

  return (
    <div>
      <button onClick={diminuir}>-10%</button>
      <button onClick={aumentar}>+10%</button>
      <div style={{
        width: "100%",
        height: "20px",
        background: "#ccc",
        marginTop: "10px"
      }}>
        <div style={{
          width: `${progresso}%`,
          height: "100%",
          background: "green"
        }} />
      </div>
      <p>Progresso: {progresso}%</p>
    </div>
  )
}
export default Progresso;