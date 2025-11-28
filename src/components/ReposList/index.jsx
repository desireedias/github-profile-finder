import { useEffect, useState } from "react";

import styles from './ReposList.module.css'

const ReposList = ({nomeUsuario, aoObterErro}) => {
    const [repos, setRepos] = useState([]);
    const [estaCarregando, setEstaCarregando] = useState(true);
    const [erro, setErro] = useState(null   )

    useEffect(() => {
        setEstaCarregando(true);
        setErro(null); //limpa o erro anterior ao iniciar nova busca
        setRepos([]); //Limpa a lista de repositórios anterior
        fetch(`https://api.github.com/users/${nomeUsuario}/repos`)
        .then(res => {
            if (res.status === 404) {
                throw new Error("Usuário não encontrado");
            } if (!res.ok){//para outros erros http
                throw new Error(`Erro de requisição: ${res.status}`)
            } 
            return res.json();
        })
        .then(resJson => {
            setTimeout(() => {
                
                setEstaCarregando(false);
                setRepos(resJson);
            }, 3000);
        })
        //o catch pega o erro lançado (seja 404 ou outros)
        .catch(error => {
            setEstaCarregando(false)//para o carregamento
            setErro(error.message);

            if (aoObterErro) {
                aoObterErro(error.message);
            }
            console.error("Houve um erro", error);

        })
    }, [nomeUsuario, aoObterErro])
    

    return(
        <div className="container">
        {estaCarregando ? (
        <h1 >Carregando...</h1>
        ) : erro ? (
            <h1> Erro {erro}</h1>
        ) : (
            <ul className={styles.list}>
                {/* {repos.map(repositorio => (} */}
                {repos.map(({id, name, language, html_url}) => ( //desestruturação   
                    <li className={styles.listItem} key={id}>
                        <div className={styles.itemName}>
                            <b>Nome: </b>
                            {name}
                        </div>
                        <div className={styles.itemLanguage}>
                            <b>Linguagem: 
                            </b>{language}
                        </div>
                        <a className={styles.itemLink} target="_blank" href={html_url}>Visitar GitHub</a>
                    </li>
                ))}
            </ul>
        ) }
        </div>
    )
}

export default ReposList;