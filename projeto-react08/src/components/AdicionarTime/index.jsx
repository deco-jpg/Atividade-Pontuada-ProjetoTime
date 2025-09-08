// src\components\AdicionarTime\index.jsx
import { useState } from 'react'
import './styles.css'
import logo from '../../assets/imagens/logo.png'

function AdicionarTime() {
    const [nome, setNome] = useState('')
    const [jogador, setJogador] = useState('')

    const [listaTimes, setListaTimes] = useState([]);
    const [listajogador, setListajogadores] = useState([]);

    function adicionarTime(event) {
        event.preventDefault();
        setListaTimes([...listaTimes, nome]);
        setNome('');
        setJogador('');
    }
    function adicionarJogador(event) {
        event.preventDefault();
        setListajogadores([...listajogador, jogador]);
        setJogador('');
    }
    return (
        <div className="adicionar-time">
            <img src={logo} alt="" />
            <h2>Adicionar Time</h2>
            <form onSubmit={adicionarTime}>
                <input
                    type="text"
                    placeholder="Nome do Time"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    required
                />
                <button type="submit">Adicionar Time</button>
            </form>
            <ul>
                {listaTimes.map((time, index) => (
                    <li key={index}>{time}</li>
                ))}
            </ul>
            <h2>Adicionar Jogador</h2>
            <form onSubmit={adicionarJogador}>
                <input
                    type="text"
                    placeholder="Nome do Jogador"
                    value={jogador}
                    onChange={(e) => setJogador(e.target.value)}
                    required
                />
                <button type="submit">Adicionar Jogador</button>
            </form>
            <ul>
                {listajogador.map((jog, index) => (
                    <li key={index}>{jog}</li>
                ))}
            </ul>
        </div>
    )
}
export default AdicionarTime;