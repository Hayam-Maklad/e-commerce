import { useParams, useNavigate } from "react-router"
import { useEffect, useState } from "react"
import axios from "axios"

const ProductsDetails = () => {
  const { id } = useParams()
  const [product, setProduct] = useState({})
  const navigate = useNavigate()

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios.get(`http://localhost:3000/products/${id}`)
      setProduct(data)
    }
    fetchData()
  }, [id])

  return (
    <>
      <div className="d-flex justify-content-center" style={{backgroundColor:"rgba(234, 231, 231, 1)",minHeight: "100vh", paddingTop:80,paddingBottom:80}}>
        
        <div className="card w-100" style={{ maxWidth: "700px" ,boxShadow: "0px 4px 20px rgba(192, 192, 192, 1)", backgroundColor:"rgba(233, 232, 232, 1)"}}>
         
             <img
            src={product.images}
            alt={product.title}
            className="card-img-top"
            height="300"
          />
          <div className="card-body mt-2">
            <h5 className="card-title">{product.title}</h5>
            <p className="card-text">{product.description}</p>
            <p className="card-text">brand: {product.brand}</p>
            <p className="card-text">price : {product.price}</p>
            <p className="card-text">{product.category}</p>
            <p className="card-text">rate : {product.rating}</p>
            
             <button
              className="btn " style={{marginLeft:10,backgroundColor:"rgba(79, 79, 79, 1)",color:"white"}}
              onClick={() => navigate("/products-view")}
            >
               Back to Products
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductsDetails

