import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router'


import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'
const ProductsView = () => {
     const[products,setProducts]=useState([])
    const [loader, setLoader] = useState(false);
    const navigate =useNavigate()
   const redirectToAdd = () => {
      navigate("/products/new")
  }
   const handleEdit = (id) => {
    navigate(`/products/${id}`)
  }
  
  const handleDelete = async (id) => {
    
    const newProducts = products.filter(product => product.id != id)
    
    setProducts(newProducts)
    await axios.delete("http://localhost:3000/products/" + id)
    toast.success("product deleted successfully")
  }
useEffect(() => {
  setLoader(true);

  const fetchData = async () => {
    const { data } = await axios.get("http://localhost:3000/products");
    console.log(data);
    setProducts(data);

  };

  setTimeout(() => {
    setLoader(false);
    fetchData();
  }, 2000);
}, []);





  return (
    <>
   <div  style={{backgroundColor:"rgba(234, 231, 231, 1)",minHeight: "100vh"}}>
     
       <button onClick={redirectToAdd} style={{marginTop:80,marginBottom:30,marginLeft:10,backgroundColor:"rgba(79, 79, 79, 1)",color:"white"}} className="btn btn ">Add product</button>
       
 {loader && <p className="text-center">loading.....</p> }
 
 <div className='container'>
 <div className=" row d-flex justify-content-center" >
         {products.map(product => (
          <div className="col-md-4 mb-3" key={product.id}>
            <div className="card h-100" style={{backgroundColor:"rgba(245, 243, 243, 1)" ,boxShadow: "0px 4px 18px rgba(192, 192, 192, 1)"}}>
              <img
                src={product.images}
                className="card-img-top"
                alt={product.name}
                height="200"
              />
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">{product.description}</p>
                
       
        
        <i className="fa-solid fa-pen-to-square" onClick={() => handleEdit(product.id)} style={{marginLeft:10,color:"rgba(79, 79, 79, 1)"}}></i>
        <i className="fa-solid fa-trash" onClick={() => handleDelete(product.id)}style={{marginLeft:10,color:"rgba(79, 79, 79, 1)"}}></i>
        <Link to={`/products-details/${product.id}`} className="btn btn" style={{marginLeft:10,backgroundColor:"rgba(79, 79, 79, 1)",color:"white"}}>
  View More
</Link>

              </div>
            </div>
            
           </div>
         ))}
       </div>
       </div>
   </div>

    </>
  )
}


export default ProductsView;



      
     