

import { useState } from 'react'
import { useNavigate } from 'react-router'
import * as z from "zod"
import axios from 'axios'
import { toast } from 'react-toastify'

const formSchema = z.object({
  username: z.string().min(3, "username must be at least 3 characters"),
  password: z.string().min(4, "password must be 4 or above characters")
})

const Login = () => {
  const [form, setForm] = useState({ username: "", password: "" })
  const [formError, setFormError] = useState({})
  const navigate = useNavigate()
  const handelChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }
  const handleSubmit = (e) => {
    e.preventDefault()
    const validationResult = formSchema.safeParse(form)

    if (!validationResult.success) {
      const fieldErrors = {}
      validationResult.error.issues.forEach(issue => {
        fieldErrors[issue.path[0]] = issue.message
      })
      setFormError(fieldErrors)
      return
    }

    setFormError({})

    axios.post("https://dummyjson.com/auth/login", {
      username: form.username,
      password: form.password
    }).then(res => {
      localStorage.setItem("token", res.data.token)
      localStorage.setItem("userId", res.data.id)
      toast.success("Login Success")
      navigate("/profile")
    }).catch(() => {
      toast.error("Invalid Username or Password")
    })
  }

  return (
    <>
      <div className="w-100 d-flex justify-content-center align-items-center " style={{
        minHeight: "100vh", width: "100vw",
        
        backgroundColor:"rgba(79, 79, 79, 1)"
      }}>


<div className="d-flex justify-content-center align-items-center "  style={{width:700, height:400,boxShadow: "0px 4px 20px rgba(106, 106, 106, 1)", backgroundColor:"rgba(79, 79, 79, 1)"}}>
        <form onSubmit={handleSubmit} style={{
          width: "100%", maxWidth: "400px",
        }}>
          <div className="mt-3 d-flex justify-content-center align-items-center" >
            
            <input type="text" className="form-control" placeholder="Enter username"
              name='username' value={form.username} onChange={handelChange} />
            {formError.username && <div className='alert alert-danger'>{formError.username}</div>}
          </div>

          <div className=" mt-5 d-flex justify-content-center  ">
            
            <input type="password" className="form-control" placeholder="Enter password"
              name='password' value={form.password} onChange={handelChange} />
            {formError.password && <p className='alert alert-danger'>{formError.password}</p>}
          </div>
     <div className="mt-5 d-flex justify-content-center">
        <input type="submit" value="Login" className="btn btn-light w-50" />
      </div>
         
        </form>
        </div>
      </div>
    </>
  )
}

export default Login





