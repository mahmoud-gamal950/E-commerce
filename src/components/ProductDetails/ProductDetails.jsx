import React from 'react'
import { useParams } from 'react-router-dom';
import { useEffect } from 'react'; 
import axios from 'axios';
import { useState } from 'react';
import { useContext } from 'react';
import { cartContext } from '../../Context/cartContext';
import toast from 'react-hot-toast';


export default function ProductDetails() {

  let {id}= useParams(); 
    console.log(id)
    const [Details, setDetails] = useState(null) 

    let {addProductToCart} = useContext(cartContext);
    
        async function addProducts(productId){
          let response =  await addProductToCart(productId)
          console.log('re = ' , response)
          if(response.data.status=='success'){
            toast.success(response.data.message)
          }
          else{
            toast.error(response.data.message)
          }

        }

      async function getProductDetails(){
    await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`) 

    .then( ({data})=>{
      console.log(data.data);
      setDetails(data.data);
    } )

    .catch( ()=>{} )

  }

  useEffect( ()=>{
    getProductDetails();
  } , [id])


    return (
<div className='d-flex flex-wrap justify-content-center align-items-center my-3 gap-4'>

      <div className='w-25'>
        <img src={Details?.imageCover} alt={Details?.title} className='w-100' />
      </div>

      <div className='w-50 justify-content-center align-content-center'>
        <h1>{Details?.title}</h1>  
        <p>{Details?.description}</p>
        <p>{Details?.category.name}</p>
        
        <div className="d-flex justify-content-between my-2">
        <span>{Details?.price} EGP</span>
        <span>{Details?.ratingsQuantity}<i className="fas fa-star text-warning"></i></span>
        </div>
        <button onClick= {()=>{addProducts(Details?.id)}}  className='btn bg-info text-white p-2 w-100'>Add To Cart</button>
      </div>

    </div>
  )
}








//Different APi




// import React from 'react'
// import { useEffect } from 'react'; 
// import axios from 'axios';
// import { useState } from 'react';


// export default function ProductDetails() {

  
//     let  [Details, setDetails] = useState(null) 

//       async function getProductDetails(){
//     await axios.get(`https://fakestoreapi.com/products/1`) 

//     .then( ({Response})=>{
//       console.log(Response.data);
//       setDetails(Response.data);
//     } )

//     .catch( ()=>{} )

//   }

//   useEffect( ()=>{
//     getProductDetails();
//   } , [])


//   return (
//     <div className='d-flex justify-content-center align-items-center'>
//       <div className='w-25'>
//           <img src = {Details?.image} alt='' className='w-100'/>
//       </div>
//         <div className='w-50'>
//           <h1>{Details?.title}</h1>
//           <p>{Details?.decription}</p>
//           <p>{Details?.category}</p>
//             <div className='d-flex justify-content-between my-2'>
//                 <span>{Details?.price} EGP</span>
//             </div>
//             <button className= 'btn bg-info text-white p-2 w-100'>Add To Cart</button>
//         </div>
//     </div>
//   )
// }
