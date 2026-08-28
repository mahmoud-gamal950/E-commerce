import React from 'react'
import found from '../../assets/images/Rigester.png'
import { useFormik } from 'formik'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
 import * as Yup from 'yup';
import { useState } from 'react';
import { useContext } from 'react';
import { UserContext } from '../../Context/UserContext';
export default function Login() {
    let {isLogin ,setLogin } = useContext(UserContext);
    let navigate = useNavigate()
    let [apiError , setError] = useState('');
  async function handleLogin(FormData){
    
    console.log('Login',FormData);
    await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin',FormData)
    .then((response) => {    
       console.log('success',response.data)
        if(response.data.message === 'success'){
          localStorage.setItem('userToken', response.data.token);
          setLogin(response.data.token);
          navigate('/')
        }
    }
  )
   .catch((error) => {    console.log('error:', error.response);
    setError(error.response.data.message)
  }
)
  
}

    //Validation
      let ValidationSchema= Yup.object({
      email:Yup.string().required('Email is required').email('Invalid email format'),
      password:Yup.string().required('Password is required').min(6,'Password must be at least 6 characters'),

    });

      let formik = useFormik({
        initialValues: {
          email:'',
          password:'',
        },
        validationSchema:ValidationSchema,
        onSubmit: handleLogin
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
                <img src={found} alt="BootstrapBrain Logo" width="175" height="57"/>
              </a>
            </div>
            <h2 className="fs-12 fw-bold text-center text-primary mb-4">Enter your details to Login</h2>
            {
              apiError? 
              <div className='text-danger bg-danger-subtle p-3 rounded-2 mb-3'>{apiError}</div>   
              : null   
            }

            <form onSubmit={formik.handleSubmit}  action="#!">
              <div className="row gy-2 overflow-hidden">
               
                
                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="email" className={`form-control ${formik.touched.email && formik.errors.email ? 'is-invalid' : ''}`} name="email" value={formik.values.email} id="email" placeholder="name@example.com" required/>
                    <label htmlFor="email" className="form-label">Email</label>
                  </div>
                </div>
                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="password" className={`form-control ${formik.touched.password && formik.errors.password ? 'is-invalid' : ''}`} name="password" id="password" value={formik.values.password} placeholder="Password" required/>
                    <label htmlFor="password" className="form-label">Password</label>
                    {formik.touched.name && formik.errors.name ? (
                      <div className="text-danger">{formik.errors.name}</div>
                      ) : null}

                  </div>
                </div>

                <div className="col-12">
                  <div className="d-grid my-3">
                    <button className="btn btn-primary btn-lg" type="submit">Login Now</button>
                  </div>
                </div>
                <div className="col-12">
                  <p className="m-0 text-secondary text-center">Already have an account? <a href="#!" className="link-primary text-decoration-none">Sign in</a></p>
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


