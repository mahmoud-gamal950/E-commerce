import React from 'react'

export default function Brands() {
  const brands = [
    {
      name: "Nike",
      image: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg"
    },
    {
      name: "Adidas",
      image: "https://upload.wikimedia.org/wikipedia/commons/2/20/Adidas_Logo.svg"
    },
    {
      name: "Under Armour",
      image: "https://upload.wikimedia.org/wikipedia/commons/4/44/Under_armour_logo.svg"
    },
  ]

  return (
    
    <div className='container py-5 min-vh-100'>
      
      <h2 className='text-center fw-bold mb-5'>
        Top Brands
      </h2>

      
      <div className='row g-4 justify-content-center align-items-center'>

        {brands.map((brand, index) => (
          <div key={index} className='col-lg-3 col-md-4 col-sm-6'>

            
            <div className='brand-card shadow-sm rounded p-4 text-center d-flex align-items-center justify-content-center bg-white' 
                  style={{ height: '180px' }}> 

              <img 
                src={brand.image} 
                alt={brand.name}
                className='img-fluid' 
                style={{ maxHeight: '100px', objectFit: 'contain' }}
              />

            </div>
          </div>
        ))}

      </div>
    </div>
  )
}