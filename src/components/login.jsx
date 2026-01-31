import '../App.css'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

function Login() {
  const [loginUser, setLoginUser] = useState({
    email: "",
    password: ""
  })

  const navigate = useNavigate()

  function handleChange(e) {
    setLoginUser({ ...loginUser, [e.target.name]: e.target.value })
  }

  async function submitDetails(e) {
    e.preventDefault()

    try {
      const res = await axios.post("http://localhost:8080/login", loginUser)

      if (res.status === 200) {
        alert("User Login Successful")
        localStorage.setItem("user", JSON.stringify(res.data))
        navigate('/dashboard')
      }
    } catch (err) {
      alert("Invalid Details")
      console.log(err)
    }
  }

  return (
    <div className="Third-div">
      <h1>Login here</h1>

      <form onSubmit={submitDetails}>
        <input
          type="text"
          name="email"
          placeholder="Enter Username"
          value={loginUser.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={loginUser.password}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>

        <Link to="/register">Don't you have an account?</Link>
      </form>
    </div>
  )
}

export default Login
