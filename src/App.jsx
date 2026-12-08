import { useState, useEffect } from "react";
import './App.css'

export default function App() {

  
  const [modelo, setModelo] = useState("")
  const [marca, setMarca] = useState("")
  const [ano, setAno] = useState("")
  const [placa, setPlaca] = useState("")
  const [podeSalvar, setPodeSalvar] = useState(false)
  const [requisicao, setRequisicao] = useState("")
  const modeloValido = modelo.trim().length >= 2
  const marcaValida = marca.trim().length >= 2

   const anoValido = Number.isInteger(Number(ano)) &&
    Number(ano) >= 1886 &&
    Number(ano) <= new Date().getFullYear() + 1


  const placaValida = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/.test(placa)

  useEffect(() => {
    setPodeSalvar(
      modeloValido &&
      marcaValida &&
      anoValido &&
      placaValida
    )
  }, [modeloValido, marcaValida, anoValido, placaValida])


   function salvar(event) {
    event.preventDefault()

    const veiculo = {
      modelo: modelo.trim(),
      marca: marca.trim(),
      ano: Number(ano),
      placa: placa
    }

    const json = JSON.stringify(veiculo, null, 2)

    const post = "POST /api/veiculos HTTP/1.1\n" +
      "Host: localhost:8080\n" +
      "Content-Type: application/json\n\n" +
      json

    setRequisicao(post)
  }


  return (
    <main>

      <form onSubmit={salvar}>
      <h1>Cadastrar veículo</h1>

      <label htmlFor="modelo">Modelo</label>
      <input type="text" name="modelo" id="modelo" value={modelo} onChange={(event) => setModelo(event.target.value)}/>

      {modelo !== "" && !modeloValido && <p>Modelo inválido.</p>}


      <label htmlFor="marca">Marca</label>
      <input type="text" name="marca" id="marca" value={marca} onChange={(event) => setMarca(event.target.value)}/>

      {marca !== "" && !marcaValida && <p>Marca inválida.</p>}

      <label htmlFor="ano">Ano</label>
      <input type="number" name="ano" id="ano" value={ano} onChange={(event) => setAno(event.target.value)}/>

      {ano !== "" && !anoValido && <p>Ano inválido.</p>}

      <label htmlFor="placa">Placa</label>
      <input type="text" name="placa" id="placa" value={placa} onChange={(event) => setPlaca(event.target.value.toUpperCase())}/>

      {placa !== "" && !placaValida && <p>Placa inválida.</p>}
      
      <button type="submit" disabled={!podeSalvar}>Cadastrar veículo</button>

        {requisicao !== "" && <> <h2>Requisição POST</h2> <pre>{requisicao}</pre></> }

    </form>

    </main>
  );
}