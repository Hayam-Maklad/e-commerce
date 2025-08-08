
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const Profile = () => {
  const [users, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");


    fetch(`https://dummyjson.com/users/${userId}`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    })
      .then(res => res.json())
      .then(data => {
        setUser(data);
      })
      .catch(() => {
        navigate("/login");
      });
  }, [navigate]);

  if (!users) {
    return <h3 className="text-center mt-5">Loading profile...</h3>;
  }

 
  return (
    <>
       <div className=" d-flex justify-content-center align-items-center "  style={{backgroundColor:"rgba(234, 231, 231, 1)",minHeight: "100vh"}}>
       
       
        <div className="card text-center " style={{width:500,boxShadow: "0px 4px 20px rgba(192, 192, 192, 1)",backgroundColor:"transparent"}}>
          <img
            src={users.image}
            alt="User"
            className="card-img-top rounded-circle mx-auto"
            style={{ width: "150px", height: "150px", objectFit: "cover" ,marginTop:50}}
          />
          <div className=' d-grid gap-2 px-4'>
          <h5 className="card-title">username : {users.username}</h5>
          <h5 className="card-title">Name: {users.firstName + " " + users.lastName}</h5>
          <h5 className="card-title">maidan Name : {users.maidenName}</h5>
          <h5 className="card-title">age : {users.age}</h5>
          <h5 className="card-title">gender: {users.gender}</h5>
          <h5 className="card-title">birthDate: {users.birthDate}</h5>
          <h5 className="card-title">eyeColor: {users.eyeColor}</h5>
          </div>
        </div>
      </div> 



    </>
  )
}

export default Profile;
