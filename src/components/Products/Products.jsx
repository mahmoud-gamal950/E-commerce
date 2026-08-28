import React, { useContext } from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import Loader from '../Loader/Loader'
import { Link } from 'react-router-dom'
import { cartContext } from '../../Context/cartContext'
import toast from 'react-hot-toast'
import CategorySlider from '../CategorySlider/CategorySlider'


export default function Products() {
  
    const [isLoading, setLoading] = useState(true)
    let [Product, setProduct] = useState([])
    let {addProductToCart} = useContext(cartContext);

    async function addProducts(productId){
      let response =  await addProductToCart(productId)
      console.log('re = ' , response);
      if(response.data.status=='success'){
            toast.success(response.data.message)
          }
          else{
            toast.error(response.data.message)
          }


    }

  async function getProducts(){
    await axios.get('https://ecommerce.routemisr.com/api/v1/products')
    .then( (response)=>{
      console.log('response', response.data.data);
      setProduct(response.data.data)
      setLoading(false)
    } )

    .catch( ()=>{
      setLoading(false);
    } )
  }

  useEffect( ()=>{

    getProducts();

  } , [])


  return (
    <>
    <CategorySlider/>
    <div className='container d-flex flex-wrap my-3'>
      {
      !isLoading ? 
        (
        Product.map((ProductsInfo)=>{
          return(
            <>
            
              <div className='w-25 border p-3 styleProducts'>
              <Link to={`/productDetails/${ProductsInfo.id}`} className="text-decoration-none text-dark">
                <img src={ProductsInfo.imageCover} alt="" className='w-100' />
              <span className='d-block text-success fw-semibold'>{ProductsInfo.category.name}</span>
              <span className='d-block text-success fw-semibold'>{ProductsInfo.title.split(' ').slice(0, 3).join(' ')}</span>

              <div className='d-flex justify-content-between'>
                <span className='d-block text-success fw-semibold'>{ProductsInfo.price} EGP</span>
                <span><i className='fas fa-star text-warning'></i>{ProductsInfo.ratingsQuantity} </span>
              </div>
              </Link>
              <button onClick= {()=>{addProducts(ProductsInfo.id)}}  className='btn btn-success p-2 w-100 my-4 custom-btn'>Add To Cart</button>
            </div>
            
            </>
          )
        })
        )
      :
      <Loader/>
    }
    </div>
    
    </>
  )
}


























// Different APi



// import React from 'react'
// import { useState } from 'react'
// import axios from 'axios'
// import { useEffect } from 'react'
// import Loader from '../Loader/Loader'
// import { Link } from 'react-router-dom'


// export default function Products() {
//     const [isLoading, setLoading] = useState(true)
//     let [Product, setProduct] = useState([])

//   async function getProducts(){
//     await axios.get('https://ecommerce.routemisr.com/api/v1/products')
//     .then( (response)=>{
//       console.log('response', response.data.data);
//       setProduct(response.data.data)
//       setLoading(false)
//     } )

//     .catch( ()=>{
//       setLoading(false);
//     } )
//   }

//   useEffect( ()=>{

//     getProducts();

//   } , [])


//   return (
//     <>
//     <div className='container d-flex flex-wrap my-3'>
//      {
//       !isLoading ? 
//         (
//         Product.map((ProductsInfo)=>{
//           return(
//             <>
            
//               <div className='w-25 border p-3 styleProducts'>
//               <Link to={`/productDetails/${ProductsInfo.id}`}>
//                 <img src={ProductsInfo.imageCover} alt="" className='w-100' />
//               <span className='d-block text-info'>{ProductsInfo.category.name}</span>
//               <span className='d-block mb-3'>{ProductsInfo.title.split(' ').slice(0, 3).join(' ')}</span>

//               <div className='d-flex justify-content-between'>
//                 <span>{ProductsInfo.price} EGP</span>
//                 <span><i className='fas fa-star text-warning'></i>{ProductsInfo.ratingsQuantity} </span>
//               </div>
//               </Link>
//               <button className='btn bg-info text-white p-2 w-100 my-4'>Add To Cart</button>
//             </div>
            
//             </>
//           )
//         })
//         )
//       :
//       <Loader/>
//     }
//     </div>
    
//     </>
//   )
// }