import React from 'react'

export default function Footer() {
  return (

    <footer className='footer-section'>

      <div className='container'>

        <div className='row gy-5'>

          

          <div className='col-md-4'>

            <h2 className='footer-logo'>
              FreshCart
            </h2>

            <p className='footer-text'>
              FreshCart is your trusted online shopping destination
              for fashion, electronics, and daily essentials with
              the best prices and fast delivery.
            </p>

            <div className='footer-social d-flex gap-3'>

              <i className='fab fa-facebook-f'></i>
              <i className='fab fa-instagram'></i>
              <i className='fab fa-youtube'></i>
              <i className='fab fa-tiktok'></i>

            </div>

          </div>

          

          <div className='col-md-2'>

            <h4 className='footer-title'>
              Quick Links
            </h4>

            <ul className='list-unstyled footer-links'>

              <li>Home</li>
              <li>Products</li>
              <li>Brands</li>
              <li>Cart</li>

            </ul>

          </div>

          

          <div className='col-md-3'>

            <h4 className='footer-title'>
              Categories
            </h4>

            <ul className='list-unstyled footer-links'>

              <li>Fashion</li>
              <li>Electronics</li>
              <li>Shoes</li>
              <li>Accessories</li>

            </ul>

          </div>

          

          <div className='col-md-3'>

            <h4 className='footer-title'>
              Contact Us
            </h4>

            <div className='footer-contact'>

              <p>
                <i className='fas fa-location-dot me-2'></i>
                Egypt
              </p>

              <p>
                <i className='fas fa-phone me-2'></i>
                +20 128 251 8219
              </p>

              <p>
                <i className='fas fa-envelope me-2'></i>
                mahmoudgamal8@hotmail.com
              </p>

            </div>

          </div>

        </div>

        <hr className='footer-line' />

        

        <div className='footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center'>

          <p className='mb-0'>
            © 2026 FreshCart. All Rights Reserved
          </p>

          <div className='payment-methods d-flex gap-3 mt-3 mt-md-0'>

            <i className='fab fa-cc-visa'></i>
            <i className='fab fa-cc-mastercard'></i>
            <i className='fab fa-paypal'></i>
            <i className='fab fa-apple-pay'></i>

          </div>

        </div>

      </div>

    </footer>
  )
}





