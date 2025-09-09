import Likes from "./Likes"
import ControleNota from "./ControleNota"
import Votacao from "./Votacao"
import Carrinho from "./Carrinho"
import ConversorTemperatura from "./ConversorTemperatura"
import Progresso from "./Progresso"

export default function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Atividades React</h1>

      <h2>Atividade 1 - Like/Deslike</h2>
      <Likes />

      <h2>Atividade 2 - Controle de Nota</h2>
      <ControleNota />

      <h2>Atividade 3 - Votação</h2>
      <Votacao />

      <h2>Atividade 4 - Carrinho</h2>
      <Carrinho />

      <h2>Atividade 5 - Conversor de Temperatura</h2>
      <ConversorTemperatura />

      <h2>Atividade 6 - Barra de Progresso</h2>
      <Progresso />
    </div>
  )
}
