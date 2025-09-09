import { useState } from "react"

function Carrinho() {
  const precoUnitario = 50
  const [quantidade, setQuantidade] = useState(1)

  const aumentar = () => setQuantidade(quantidade + 1)
  const diminuir = () => {
    if (quantidade > 1) setQuantidade(quantidade - 1)
  }

  return (
    <div>
      <button onClick={diminuir}>-</button>
      <span> Quantidade: {quantidade} </span>
      <button onClick={aumentar}>+</button>
      <p>Valor Total: R$ {quantidade * precoUnitario},
      00</p>
    </div>
  )
}
export default Carrinho;