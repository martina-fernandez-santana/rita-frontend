import { useContext } from 'react'
import CarritoContext from '../context/CarritoContext'
import './Header.scss'
import Navbar from './Navbar'
import { Link } from 'react-router-dom';

const Header = () => {
  const { carrito } = useContext(CarritoContext)
  const total = carrito.reduce((suma, producto) => suma + producto.cantidad, 0)

  return (
    <header className="main-header">
    <input type="checkbox" id="menu" aria-label="Menú" />
<Navbar/>
<div className="search-bar">
      <div className="search-bar__logo-container">
        <a href="/" className="search-bar__logo-link">
          <img
            src="/img/rita.svg"
            alt="Rita"
            className="search-bar__logo"
          />
        </a>
      </div>
      <form action="#" className="search-bar__form-container">
        {/* <label htmlFor="busqueda" className="search-bar__form-label"></label> */}
        <input type="search" className="search-bar__form-search" id="busqueda" aria-label="Buscar" placeholder="Buscar" />
        <button aria-label="Buscar" type="submit" className="search-bar__form-submit">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="currentColor"
            >
              <path d="M21.71 20.29l-5.4-5.4a8 8 0 1 0-1.42 1.42l5.4 5.4a1 1 0 0 0 1.42-1.42zM10 16a6 6 0 1 1 6-6 6 6 0 0 1-6 6z"/>
            </svg>
          </button>
      </form>
      <div className="search-bar__carrito-container">
       
       <Link to="Carrito">
        <img
          src="/img/minicart.svg"
          alt="Carrito"
          className="search-bar__carrito-image"
        />
        {total > 0 && <span className="cart-count">{total}</span>}
       </Link>
      </div>
      <div className="menu-toogle">
        <label htmlFor="menu" className="menu-toogle__label">
        <svg
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className='menu-toogle__icon'
    >
      <rect y="5" width="30" height="2" fill="currentColor" />
      <rect y="14" width="30" height="2" fill="currentColor" />
      <rect y="23" width="30" height="2" fill="currentColor" />
    </svg>
        </label>
      </div>
    </div>
  
  </header>
  );
};

export default Header