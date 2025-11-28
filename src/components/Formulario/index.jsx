import { useState, useEffect } from "react"

const Formulario = () => {
    //let [valor, setValor] = useState(0)  --> padrao de uso para o 'useState'

    const [materiaA, setMateriaA] = useState(0);//um estado
    const [materiaB, setMateriaB] = useState(0);
    const [materiaC, setMateriaC] = useState(0);
    const [nome, setNome] = useState('');

    useEffect(() => {
        console.log('O componete iniciou');

        return () => {
            console.log('O componente finalizou')
        }
    }, [])

    useEffect(() => {
        console.log('O estado nome mudou')
    }, [nome])

    useEffect(() => {
        console.log('Materia A mudou para:' + materiaA);
    }, [materiaA, materiaB, materiaC])

    const alteraNome = (evento) => {
        //console.log(evento.target.value)
        //setNome(evento.target.value)
        setNome(estadoAnterior => {

            return evento.target.value
        })
    } 

    const renderizaResultado = () => {
        const soma = materiaA + materiaB + materiaC;
        const media = soma / 3;

        if (media >= 7){
            return (
                <p>Olá, {nome}, voce foi aprovado!</p>
            )
        } else {
            return (
                <p>Olá, {nome}, voce não foi aprovado!</p>
            )
        }

    }



    return (
        <form>
            <ul>
                {[1, 2, 3, 4, 5].map(item =>( 
                    <div>
                        <li key={item}>{item}</li>
                    </div>
                    ))}
            </ul>
            <input type="text" placeholder="Seu nome" onChange={alteraNome} />
            <input type="number" placeholder="Nota Matéria A" onChange={evento => setMateriaA(parseInt(evento.target.value))} />
            <input type="number" placeholder="Nota Matéria B" onChange={evento => setMateriaB(parseInt(evento.target.value))}/>
            <input type="number" placeholder="Nota Matéria C" onChange={evento => setMateriaC(parseInt(evento.target.value))} />
            {renderizaResultado()}
        </form>
        
    )
}

export default Formulario