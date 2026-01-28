import './App.css'
import { Banner } from './components/Banner'
import { CardEvento } from './components/CardEvento'
import { FormularioDeEvento } from './components/FormularioDeEvento'
import { Tema } from './components/Tema'
// no react, componentes são FUNÇÕES

function App() {

  const temas = [
    {
      id: 1,
      nome: 'FRONT-END'
    },
    {
      id: 2,
      nome: 'BACK-END'
    },
    {
      id: 3,
      nome: 'DEVOPS'
    },
    {
      id: 4,
      nome: 'INTELIGÊNCIA ARTIFICIAL'
    },
    {
      id: 5,
      nome: 'DATA SCIENCE'
    },
    {
      id: 6,
      nome: 'CLOUD'
    }
  ]

  const eventos = [
    {
      capa: 'https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png',
      tema: temas[0],
      data: new Date(),
      titulo: 'Mulheres no Front',
      descricao: 'Valorizando e impulsionando a participação feminina no desenvolvimento front-end.'
    }
  ]

  return (
    <main>
      <header>
        <img src="/logo.png" alt="" />
      </header>
      <Banner />
      <FormularioDeEvento temas={temas}/>
      {temas.map(function (item) {
        return (
          <section key={item.id}>
            <Tema tema={item} />
            <CardEvento evento={eventos[0]} />
          </section>
        )
      })}
    </main>
  )
}

export default App