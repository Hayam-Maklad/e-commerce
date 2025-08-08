
import axios from 'axios'
import { useState } from 'react'
import { useEffect } from 'react'
import { useNavigate , useParams } from 'react-router';
import { toast } from 'react-toastify';

const AddProduct = () => {

     const [product,setProduct] = useState({id:"" , title:"" ,description:"" ,images:""})
    const [products,setProducts] = useState([])
    const navigate=useNavigate()
     const {id} = useParams()

      
     const handleChange = (e) => {
            if (id == "new") {
                setProduct({...product  ,id:String(products.length+1) ,[e.target.name] :e.target.value})
            } 
            else {
               
                 setProduct({...product  ,id,[e.target.name] :e.target.value})
            }
    }


    useEffect(() => {
        const fetchData = async () => {
            
            let {data} =  await axios.get(`${id == "new" ? "http://localhost:3000/products" :`http://localhost:3000/products/${id}`}`)
            console.log(data);
            setProducts(data)
        }
        fetchData()
    },[id])


     const handleSubmit = async (e) => {
        e.preventDefault()
        if (product.title != "" ) {
            if (id == "new") {
                await axios.post("http://localhost:3000/products" ,product)
                toast.success("product added successfully");
            } else {
                await axios.put(`http://localhost:3000/products/${id}` ,product)
                toast.success("product edited successfully");
            }
             
             navigate("/products-view", { replace: true });
            
        }
         
    }
  return (
    <>



 <div className="" style={{backgroundColor:"rgba(234, 231, 231, 1)",minHeight: "100vh"}}>
    <div className='container '>
            <h2>{id === "new" ? "Add product" : "Edit product"}</h2>
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
  <label htmlFor="exampleFormControlInput3" className="form-label mt-5">Product Image URL</label>
  <input
    type="text" className="form-control" id="imageInput" placeholder="Enter image URL" name="images"
      value={product.images} 
      onChange={handleChange}
  />
</div>
            <div className="mb-3">
            <label htmlFor="exampleFormControlInput1" className="form-label">product title</label>
            <input type="text" className="form-control" id="exampleFormControlInput1" placeholder="product title" value={product.title} name='title' onChange={handleChange}/>
            </div>

             <div className="mb-3">
             <label  htmlFor="exampleFormControlInput2" className="form-label">product description</label>
             <input type="text" className="form-control" id="exampleFormControlInput2" placeholder="product description" value={product.description} name='description' onChange={handleChange}/>
             </div>
           

            <div className="mb-3">
             <label  htmlFor="exampleFormControlInput2" className="form-label">product price</label>
             <input type="text" className="form-control" id="exampleFormControlInput2" placeholder="product price" value={product.price} name='price' onChange={handleChange}/>
             </div>

              <div className="mb-3">
             <label  htmlFor="exampleFormControlInput2" className="form-label">product brand</label>
             <input type="text" className="form-control" id="exampleFormControlInput2" placeholder="product brand" value={product.brand} name='brand' onChange={handleChange}/>
             </div>

              <div className="mb-3">
             <label  htmlFor="exampleFormControlInput2" className="form-label">product rating</label>
             <input type="text" className="form-control" id="exampleFormControlInput2" placeholder="product rating" value={product.rating} name='rating' onChange={handleChange}/>
             </div>

             
             <input type="submit" value={id === "new" ? "Add Product" : "Edit Product"} className='btn ' style={{marginLeft:10,backgroundColor:"rgba(79, 79, 79, 1)",color:"white"}}/>
            </form>
            </div>
        </div>
    </>
  )
}
export default AddProduct;