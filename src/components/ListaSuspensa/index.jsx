import './lista-suspensa.estilos.css'

export function ListaSuspensa ({ itens, ...rest }) {

    return (
        <select className='lista-suspensa-form' defaultValue="" id={rest.id} name={rest.name}>
            <option value="" disabled>Selecione uma opção</option>
            {itens.map(function (item) {
                return <option id='lista-suspensa-item' key={item.id} value={item.id}>{item.nome}</option>
            })}
        </select>
    )
}