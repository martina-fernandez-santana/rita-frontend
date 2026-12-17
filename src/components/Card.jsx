import { useNavigate } from 'react-router-dom';
import './Card.scss'
import Cantidad from '../cart/Cantidad'


const Card = ({ producto }) => {

  const navigate = useNavigate()

  const handleVerDetalles = () => {
    navigate(`/producto/${producto.id}`);
  };
  return (
    <div className='card' onClick={handleVerDetalles}>
    <article className='card__article'>
      <div className='card__image-container'>
        <img src={producto.foto} alt={producto.name} className='card__image' />
      </div>
      <div className='card__content'>
        <h3 className='card__heading'>{producto.name}</h3>
        <div className='button-card'>
          <Cantidad producto={producto} />
        </div>
        
      </div>
    </article>
  </div>
  )
}

export default Card