import { useState } from "react";//por convenção deixamos as 'dependencias' do react primeiro

import Perfil from "./components/Perfil/Index";//e depois importar nossos arquivos
import ReposList from "./components/ReposList";

function App() {
const [nomeUsuario, setNomeUsuario ] = useState('');
const [erroAPI, setErroAPI] = useState(null);

const handleErro = (mensagem) => {
  setErroAPI(mensagem)
}

const handleBusca = (valor) => {
  setErroAPI(null);
  setNomeUsuario(valor)
}


return(
  <div className="container">
      <h1 className="titulo-busca">GitHub Profile Search</h1>
      <input className="input-profile" type="text" 
      placeholder="Digite o nome de usuário Github e depois enter" 
      onBlur={(e) => handleBusca(e.target.value)}  
      onKeyDown={(e) => {
          if (e.key === "Enter") handleBusca(e.target.value);
        }}/>

        {erroAPI ? (
          <h2 className="erro-message">Erro: {erroAPI}</h2>
        ) : (
          nomeUsuario.length > 4 && (
            <div>
              <Perfil nomeUsuario={nomeUsuario} />
              <ReposList nomeUsuario={nomeUsuario} aoObterErro={handleErro}/>
            </div>
          )
          
        )}


  </div>
)
}

export default App
