import './formulario-de-evento.estilos.css'
import { CampoDeEntrada } from "../CampoDeEntrada";
import { CampoDeFormulario } from "../CampoDeFormulario";
import { Label } from "../Label";
import { TituloFormulario } from "../TituloFormulario";
import { Botao } from '../Botao';
import { ListaSuspensa } from '../ListaSuspensa';

export function FormularioDeEvento({ temas }) {

  function aoFormSubmetido(formData) {
    console.log('Form enviado', formData);
    const evento = {
      capa: formData.get('urlEvento'),
      tema: temas.find(function (tema) {
        return tema.id === Number(formData.get('temaEvento'))
      }),
      data: new Date(formData.get('dataEvento')),
      titulo: formData.get('nomeEvento'),
      descricao: formData.get('descricaoEvento')
    }
    console.log(evento);
  }

  return (
    <form className="form-evento" action={aoFormSubmetido}>
      <TituloFormulario>
        Preencha para criar um evento:
      </TituloFormulario>
      <div className="campos">
        <CampoDeFormulario>
          <Label htmlFor="nomeEvento">
            Qual o nome do evento?
          </Label>
          <CampoDeEntrada
            type="text"
            id='nomeEvento'
            placeholder='Summer dev hits'
            name='nomeEvento'
          />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="urlEvento">
            Qual a URL do evento?
          </Label>
          <CampoDeEntrada
            type="text"
            id='urlEvento'
            placeholder='https://example.com'
            name='urlEvento'
          />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="descricaoEvento">
            Descrição do evento
          </Label>
          <CampoDeEntrada
            type="text"
            id='descricaoEvento'
            placeholder='Descrição do evento'
            name='descricaoEvento'
          />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="dataEvento">
            Data do evento
          </Label>
          <CampoDeEntrada
            type="date"
            id='dataEvento'
            name='dataEvento'
          />
        </CampoDeFormulario>
        <CampoDeFormulario>
          <Label htmlFor="temaEvento">
            Tema do Evento:
          </Label>
          <ListaSuspensa id="temaEvento" name="temaEvento" itens={temas} />
        </CampoDeFormulario>
      </div>
      <div className='acoes'>
        <Botao>
          Criar evento
        </Botao>
      </div>
    </form>
  )
}