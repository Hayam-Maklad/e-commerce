
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'

const Default = () => {
  return (
    <>
    <Navbar/>
    <Outlet/>
    </>
  )
}

export default Default