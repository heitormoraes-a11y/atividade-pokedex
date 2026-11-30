import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [nome, setNome] = useState('')
  const [busca, setBusca] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [listaPokemons, setListaPokemons] = useState([])

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=10000')
      .then((resposta) => resposta.json())
      .then((dados) => {
        setListaPokemons(dados.results)
      })
      .catch(() => {
        setListaPokemons([])
      })
  }, [])

  useEffect(() => {
    if (!busca) return

    setCarregando(true)
    setErro('')

    fetch(`https://pokeapi.co/api/v2/pokemon/${busca}`)
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error('Pokémon não encontrado')
        }
        return resposta.json()
      })
      .then((dados) => {
        setPokemon(dados)
      })
      .catch(() => {
        setErro('Pokémon não encontrado. Tente novamente.')
        setPokemon(null)
      })
      .finally(() => {
        setCarregando(false)
      })
  }, [busca])

  function aoBuscar() {
    const nomeLimpo = nome.trim().toLowerCase()

    if (nomeLimpo === '') return

    setBusca(nomeLimpo)
  }

  function aoClicarSugestao(nomeEscolhido) {
    setNome(nomeEscolhido)
    setBusca(nomeEscolhido)
  }

  let sugestoes = []

  if (nome.length > 0) {
    const textoDigitado = nome.trim().toLowerCase()

    sugestoes = listaPokemons.filter((item) =>
      item.name.startsWith(textoDigitado)
    )

    sugestoes = sugestoes.slice(0, 8)
  }

  return (
    <div className="pagina">
      <div className="conteudo">
        <h1 className="titulo">Minha Pokédex</h1>

        <div className="area-busca">
          <input
            className="campo-busca"
            value={nome}
            onChange={(evento) => setNome(evento.target.value)}
            placeholder="Digite o nome do Pokémon"
          />
          <button className="botao-buscar" onClick={aoBuscar}>
            Buscar
          </button>
        </div>

        {sugestoes.length > 0 && (
          <div className="sugestoes">
            {sugestoes.map((item) => (
              <button
                key={item.name}
                className="sugestao"
                onClick={() => aoClicarSugestao(item.name)}
              >
                {item.name}
              </button>
            ))}
          </div>
        )}

        {carregando && <p className="carregando">Carregando...</p>}

        {erro && <p className="erro">{erro}</p>}

        {pokemon && (
          <div className="cartao">
            <h2 className="cartao-titulo">
              #{pokemon.id} - {pokemon.name}
            </h2>
            <img
              className="imagem-pokemon"
              src={pokemon.sprites.front_default}
              alt={pokemon.name}
            />
            <p className="info">
              Tipos: {pokemon.types.map((item) => item.type.name).join(', ')}
            </p>
            <p className="info">Altura: {pokemon.height / 10} m</p>
            <p className="info">Peso: {pokemon.weight / 10} kg</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
