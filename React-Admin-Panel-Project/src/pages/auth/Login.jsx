import React,{useState} from "react";
import {useDispatch} from "react-redux";
import {loginUser} from "../../features/auth/authSlice";

function Login(){

 const dispatch = useDispatch();

 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const handleSubmit=(e)=>{
   e.preventDefault();
   dispatch(loginUser({email,password}));
 }

 return(

  <div>
   <h2>Admin Login</h2>

   <form onSubmit={handleSubmit}>

    <input
     placeholder="Email"
     onChange={(e)=>setEmail(e.target.value)}
    />

    <input
     type="password"
     placeholder="Password"
     onChange={(e)=>setPassword(e.target.value)}
    />

    <button type="submit">
      Login
    </button>

   </form>
  </div>
 )
}

export default Login;