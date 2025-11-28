import styles from './Perfil.module.css'


const Perfil = ({nomeUsuario}) => { //desestruturação direto na arrow function
    //const {endereco, nome} = props -->desestruturação com const
    return(
        <header className={styles.header}> 
            <img className={styles.avatar} src={`https://github.com/${nomeUsuario}.png`} />
            <h1 className={styles.name}>
                {nomeUsuario} 
            </h1>
            </header>
    )

}

export default Perfil;