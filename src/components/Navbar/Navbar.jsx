import React, { useContext } from 'react'
import found from '../../assets/images/Logo.jpg'
import { NavLink, useNavigate } from 'react-router-dom'
import { UserContext } from '../../Context/UserContext'
import { cartContext } from '../../Context/cartContext'

export default function Navbar() {

  let { isLogin, setLogin } = useContext(UserContext)
  let { cartNumber } = useContext(cartContext)

  let navigate = useNavigate()

  function LogOut() {
    localStorage.removeItem('userToken')
    setLogin(null)
    navigate('/Login')
  }

  return (
    <nav className='navbar navbar-expand-lg bg-white shadow-sm sticky-top py-2'>

      <div className='container'>

        {/* Logo */}
        <NavLink to={''} className='navbar-brand d-flex align-items-center'>

          <img
            src={found}
            alt='logo'
            width={55}
            className='rounded-circle'
          />

          <span className='fw-bold fs-4 ms-2 text-dark'>
            Fresh Cart
          </span>

        </NavLink>

        {/* Button Mobile */}

        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarContent'
        >
          <span className='navbar-toggler-icon'></span>
        </button>

        {/* Links */}

        <div className='collapse navbar-collapse' id='navbarContent'>

          {
            isLogin ?

              <ul className='navbar-nav mx-auto mb-2 mb-lg-0'>

                <li className='nav-item'>
                  <NavLink to={''} className='nav-link px-3'>
                    Products
                  </NavLink>
                </li>

                <li className='nav-item'>
                  <NavLink to={'brands'} className='nav-link px-3'>
                    Brands
                  </NavLink>
                </li>

                <li className='nav-item position-relative'>
                  <NavLink to={'carts'} className='nav-link px-3'>

                    <i className='fas fa-cart-shopping fs-5'></i>

                    <span className='cart-badge'>
                      {cartNumber}
                    </span>

                  </NavLink>
                </li>

              </ul>

              : null
          }

          {/* Right Side */}

          <ul className='navbar-nav ms-auto align-items-center'>

            {
              !isLogin ?

                <>
                  <li className='nav-item'>
                    <NavLink to={'Register'} className='nav-link px-3'>
                      Register
                    </NavLink>
                  </li>

                  <li className='nav-item'>
                    <NavLink to={'Login'} className='nav-link px-3'>
                      Login
                    </NavLink>
                  </li>
                </>

                :

                <li className='nav-item'>
                  <button
                    onClick={LogOut}
                    className='btn btn-danger px-4'
                  >
                    Logout
                  </button>
                </li>
            }

            {/* Social */}

            <li className='nav-item d-flex gap-3 ms-4 social-icons'>

              <i className='fab fa-facebook-f'></i>
              <i className='fab fa-instagram'></i>
              <i className='fab fa-youtube'></i>

            </li>

          </ul>

        </div>

      </div>

    </nav>
  )
}