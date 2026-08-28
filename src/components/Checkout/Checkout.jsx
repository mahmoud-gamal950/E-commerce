import React from 'react'
import { useFormik } from 'formik'
import { useParams } from 'react-router-dom'
import axios from 'axios'
export default function Checkout() {
    let headers = {
    token: localStorage.getItem('userToken')
    }
    let {cartId} = useParams();

  async function handleCheckout(FormData){
    
    console.log('Checkout',FormData);

    //call Api
    axios.post(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
      {'shippingAddress' : FormData},
      {headers :  headers},
      {params : {url:'http://localhost:5173/'}})

  .then( (response)=>{ console.log('checkout' , response) 
    location.href = response.data.session.url
  } ) 
  .catch( (error)=>{console.log('error' , error)} )
    

  
}

      let formik = useFormik({
        initialValues: {
          details:'',
          phone:'',
          city:'',
        },
      
        onSubmit: handleCheckout
      })

  return (
    <div>
      <section className="bg-light py-3 py-md-5">
  <div className="container">
    <div className="row justify-content-center">
      <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5 col-xxl-4">
        <div className="card border border-light-subtle rounded-3 shadow-sm">
          <div className="card-body p-3 p-md-4 p-xl-5">
            <div className="text-center mb-3">
              <a href="#!">
                
              </a>
            </div>
            <h2 className="fs-12 fw-bold text-center text-primary mb-4">Enter your details to Checkout</h2>
          

            <form onSubmit={formik.handleSubmit}  action="#!">
              <div className="row gy-2 overflow-hidden">
                
                
                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="text" className={`form-control ${formik.touched.details && formik.errors.details ? 'is-invalid' : ''}`} name="details" value={formik.values.details} id="details" placeholder="Enter your details" required/>
                    <label htmlFor="details" className="form-label">Details</label>
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="text" className={`form-control ${formik.touched.phone && formik.errors.phone ? 'is-invalid' : ''}`} name="phone" value={formik.values.phone} id="phone" placeholder="Enter your phone" required/>
                    <label htmlFor="phone" className="form-label">Phone</label>
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="text" className={`form-control ${formik.touched.city && formik.errors.city ? 'is-invalid' : ''}`} name="city" value={formik.values.city} id="city" placeholder="Enter your city" required/>
                    <label htmlFor="city" className="form-label">City</label>
                  </div>
                </div>

                <div className="col-12">
                  <div className="d-grid my-3">
                    <button className="btn btn-primary btn-lg" type="submit">Pay Now</button>
                  </div>
                </div>
            
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    </div>
  )
}

