import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { email } from 'zod';
import API from '../components/api';

function Login() {
    const location = useLocation();
    const navigate = useNavigate();
    
    const [logindata, setLogindata] = useState({
        email: "",
        password: ""
    });    

    function handlechange(e) {
        e.preventDefault();
        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value
        });
    }

    const formsubmit = async(e) => {
        e.preventDefault();
        //const registerdata = location.state;

        try{
        const response=await API.post("/api/user/login",logindata)
        if(response.data.success===true){
        alert("Login successful");
        navigate("/dashboard",{state:response.data.message})
       }
    } catch(error){
      console.log(error)
    }
  }

    return (
        <div className="min-h-screen flex justify-center items-center bg-green-300 p-4">

            <form onSubmit={formsubmit} className="w-full max-w-md bg-green-200 p-8 rounded-xl shadow-xl">

                <h2 className="text-xl font-bold text-center mb-8 text-black">
                    Welcome Back,Good to see you!!
                </h2>

                <div className="mb-5">
                    <label htmlFor="email" className="block mb-2 text-black font-semibold">
                        email
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        required
                        name="email"
                        value={logindata.email}
                        onChange={handlechange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                </div>

                <div className="mb-6">
                    <label htmlFor="password" className="block mb-2 text-black font-semibold">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        required
                        name="password"
                        value={logindata.password}
                        onChange={handlechange}
                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                </div>

                <button type="submit" className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition duration-300">
                    Login
                </button>

            </form>
        </div>
    );
}

export default Login;