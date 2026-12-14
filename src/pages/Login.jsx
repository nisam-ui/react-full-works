import React, { useState } from 'react'

const Login = () => {

    // const [email, setEmail] = useState("")
    // const [password, setPassword] = useState("")
    // const handleEmailChange = (e) => {
    //     setEmail(e.target.value)
    // }

    // const handlePasswordChange = (e) => {
    //     setPassword(e.target.value)
    // }

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const [formErrors, setFormErrors] = useState({})

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    // const student = {
    //     name: "Nami",
    //     age: 23
    // }


    // student["age"] = 25

    // // console.log(student["age"]);

    // console.log(student);





    // const newStudent = { ...student }

    // console.log(newStudent);

    const handleLogin = (e) => {
        e.preventDefault()

        const errors = validate(formData);


        setFormErrors(errors)

        if (Object.keys(errors).length === 0) {
            console.log("Network request send, Data :", formData);
            setFormData({
                email: "",
                password: ""
            })
        }



        // network request logic handled here
    }


    const validate = (values) => {

        const errors = {};

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

        if (!values.email) {
            errors.email = "This feild is required!"
        } if (!emailRegex.test(values.email)) {
            errors.email = "Enter a valid email address"
        }

        


        if (!values.password) {
            errors.password = "This feild is required!"
        } else if (values.password.length < 8) {
            errors.password = "Password must contain 8 characters"
        }

        return errors;
    }





    return (
        <div className=' h-screen bg-blue-950  flex justify-center items-center'>
            <form onSubmit={handleLogin} className=' bg-white  w-md p-5 rounded-4xl'>
                <h1 className=' text-4xl mb-5 font-bold text-center'>Login </h1>

                <div className=' mb-5'>
                    <label htmlFor="email">Email</label>
                    <input onChange={handleChange} value={formData.email} className=' px-5  py-2 border outline-none w-full' type="text" name="email" id="email" />
                    <p className=' text-sm text-red-600'>{formErrors.email}</p>
                </div>

                <div>
                    <label htmlFor="password">Password :</label>
                    <input onChange={handleChange} value={formData.password} className=' px-5 py-2 border outline-none w-full' type="password" name="password" id="password" />
                    <p className=' text-sm text-red-600'>{formErrors.password}</p>
                </div>

                <button className='  bg-black text-white text-lg mt-10 font-bold  w-full py-3'>
                    Login
                </button>
<br /> 
<br />
<div className='flex justify-center items-center'><p>Don't have an account ? <a href="http://localhost:5173/register">Register</a></p></div>
                
            </form>
        </div>
    )
}

export default Login