import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentList from './pages/StudentList'
import Navbar from './Components/Navbar'
import { createContext, useState } from 'react'

export const myContext = createContext()
export const themeContext = createContext()

const App = () => {

    const buttonText = "submit"
    const buttonColor = "red"

    const [theme, setTheme] = useState("light")

    return (
        <div>

            <myContext.Provider value={{ buttonText, buttonColor }}>

                <themeContext.Provider value={{ theme, setTheme }}>

                    <Navbar />

                    <Routes>

                        <Route path='/login' element={<Login />} />

                        <Route path='/register' element={<Register />} />

                        <Route path='/students' element={<StudentList />} />

                    </Routes>

                </themeContext.Provider>

            </myContext.Provider>

        </div>
    )
}

export default App