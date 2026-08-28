import React, { useContext } from 'react'
import found from '../../assets/images/Rigester.png'
import { useFormik } from 'formik'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
 import * as Yup from 'yup';
import { useState, } from "react";
import { UserContext } from '../../Context/UserContext';


export default function Register() {
    let {isLogin ,setLogin } = useContext(UserContext);
      

    let navigate = useNavigate()
    let [apiError , setError] = useState('');
  async function handleRegister(FormData){
    
    console.log('register',FormData);
    await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup',FormData)
    .then((response) => {    
                        console.log('success',response.data)
        if(response.data.message === 'success'){
          localStorage.setItem('userToken', response.data.token)
          setLogin(response.data.token)
          navigate('/Login')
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
      name:Yup.string().required('Name is required').min(3,'Name must be at least 3 characters').max(15,'Name must be less than 15 characters'),
      email:Yup.string().required('Email is required').email('Invalid email format'),
      password:Yup.string().required('Password is required').min(6,'Password must be at least 6 characters'),
      rePassword:Yup.string().required('Please re-enter your password').oneOf([Yup.ref('password'), null], 'Passwords must match')
    });

      let formik = useFormik({
        initialValues: {
          name:'',
          email:'',
          password:'',
          rePassword:'',
          phone:''
        },
        validationSchema:ValidationSchema,
        onSubmit: handleRegister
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
            <h2 className="fs-6 fw-normal text-center text-primary mb-4">Enter your details to register</h2>
            {
              apiError? 
              <div className='text-danger bg-danger-subtle p-3 rounded-2 mb-3'>{apiError}</div>   
              : null   
            }

            <form onSubmit={formik.handleSubmit}  action="#!">
              <div className="row gy-2 overflow-hidden">
                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="text" className={`form-control ${formik.touched.name && formik.errors.name ? 'is-invalid' : ''}`} name="name" value={formik.values.name} id="firstName" placeholder="First Name" required/>
                    <label htmlFor="firstName" className="form-label"> Name</label>
                    {formik.touched.name && formik.errors.name ? (
                      <div className="text-danger">{formik.errors.name}</div>
                      ) : null}

                  </div>
                </div>
                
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
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} type="password" className={`form-control ${formik.touched.rePassword && formik.errors.rePassword ? 'is-invalid' : ''}`} name="rePassword" id="RePassword" value={formik.values.rePassword} placeholder="Re-enter Password" required/>
                    <label htmlFor="RePassword" className="form-label">RePassword</label>
                    {formik.touched.rePassword && formik.errors.rePassword ? (
                      <div className="text-danger">{formik.errors.rePassword}</div>
                      ) : null}

                  </div>
                </div>

                <div className="col-12">
                  <div className="form-floating mb-3">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} className={`form-control ${formik.touched.phone && formik.errors.phone ? 'is-invalid' : ''}`} name="phone" id="phone" value={formik.values.phone} placeholder="Phone Number" required/>
                    <label htmlFor="phone" className="form-label">Phone</label>
                    {formik.touched.name && formik.errors.name ? (
                        <div className="text-danger">{formik.errors.name}</div>
                        ) : null}

                  </div>
                </div>
                <div className="col-12">
                  <div className="form-check">
                    <input onChange={formik.handleChange} onBlur={formik.handleBlur} className="form-check-input" type="checkbox" value="" name="iAgree" id="iAgree" required/>
                    <label className="form-check-label text-secondary" htmlFor="iAgree">
                      I agree to the <a href="#!" className="link-primary text-decoration-none">terms and conditions</a>
                    </label>
                  </div>
                </div>
                <div className="col-12">
                  <div className="d-grid my-3">
                    <button className="btn btn-primary btn-lg" type="submit">Register Now</button>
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
