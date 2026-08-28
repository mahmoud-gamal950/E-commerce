import React, { useContext } from 'react'
import { cartContext } from '../../Context/cartContext'
import { useEffect } from 'react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Carts() {
  let { getProductToCart, deleteProductFromCart, updateProductFromCart } = useContext(cartContext);
  let [product, setProduct] = useState([]);
   let [cartId, setcartId] = useState(null);

    async function getProduct() {
    let response = await getProductToCart();   
    console.log(response.data.data)   
    setProduct(response.data.data)
    setcartId(response.data.cartId);
  }

  useEffect( ()=>{
    getProduct()
  } , [] )

  async function deleteProduct(id) {
    console.log(id)
    let response = await deleteProductFromCart(id);   
    setProduct(response.data.data)
  }

  async function updateProduct(Id,count){
    let response = await updateProductFromCart(Id,count);
    console.log('response' , response.data.data);
    setProduct(response.data.data)
  }



    return (
    
    //{/* {Left Card} */}
    <div className='d-flex flex-wrap justify-content-center align-items-start my-5 gap-4'>
  <section className="h-100 w-75">
    {
      product?.products?.length > 0 ?
      <>
      <div className="container h-100 py-5">
    <div className="row d-flex justify-content-center align-items-center h-100">
      <div className="col-10">   
      

        { product?.products?.map( (item)=>{
          return <div className="card rounded-3 mb-4">
          <div className="card-body p-4">
            <div className="row d-flex justify-content-between align-items-center">

              <div className="col-md-2 col-lg-2 col-xl-2">
                <img src={item?.product?.imageCover} className="img-fluid rounded-3" alt={item?.product?.title} />
              </div>

              <div className="col-md-3 col-lg-3 col-xl-3">
                <p className="lead fw-normal mb-2">{item?.product?.title}</p>
                
              </div>

              <div className="col-md-3 col-lg-3 col-xl-2 d-flex">
                <button onClick={()=>{updateProduct(item?.product?.id, item?.count-1)}} data-mdb-button-init data-mdb-ripple-init className="btn btn-link px-2" onclick="this.parentNode.querySelector('input[type=number]').stepDown()">
                  <i className="fas fa-minus" />
                </button>
                <input id="form1" min={0} name="quantity" value={item?.count} type="number" className="form-control form-control-sm" />
                <button onClick={()=>{updateProduct(item?.product?.id, item?.count+1)}} data-mdb-button-init data-mdb-ripple-init className="btn btn-link px-2" onclick="this.parentNode.querySelector('input[type=number]').stepUp()">
                  <i className="fas fa-plus" />
                </button>
              </div>

              <div className="col-md-3 col-lg-2 col-xl-2 offset-lg-1">
                <h5 className="mb-0">{item?.price} EGP </h5>
              </div>

              <div className="col-md-1 col-lg-1 col-xl-1 text-end">
                <a href="#!" className="text-danger" onClick={() => deleteProduct(item?.product?.id)}><i className="fas fa-trash fa-lg" /></a>
              </div>
            </div>
          </div>
        </div>
        } )
                
        }

        

        <div className="card">
          <div className="card-body">
            <button type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-warning btn-block btn-lg">Proceed to Pay</button>
          </div>
        </div>

      </div>
    </div>
  </div>
      </>
      :<h1 className='text-success text-center my-5 '>There is no data</h1>
    }

</section>

      {/* {Right Card} */}
      <div className="card my-5" style={{width: '18rem'}}>
  <div className="card-body text-center">
    <h5 className="card-title">Shopping Card</h5>
    <p className="card-text my-3">Total Price : {product?.totalCartPrice} EGP</p>
    <Link to={`/checkout/${cartId}`} className="btn btn-primary btn-warning">CheckOut</Link>
  </div>
</div>

    
    </div>
  )

}
