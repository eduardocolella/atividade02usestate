import { useState } from "react"

function ConversorTemperatura() {
  const [celsius, setCelsius] = useState("")

  const fahrenheit = celsius ? (celsius * 9/5 + 32).toFixed(2) : ""

  return (
    <div>
      <input 
        type="number" 
        placeholder="Temperatura em Celsius" 
        value={celsius} 
        onChange={(e) => setCelsius(e.target.value)} 
      />
      {celsius && <p>{celsius}°C = {fahrenheit}°F</p>}
    </div>
  )
}
export default ConversorTemperatura;
