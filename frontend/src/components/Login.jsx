
function Login() {
  return (
    
  <div className="login-container">
      <h3>Login page</h3>
      <form action="/login" method="POST">
        <div>
          <input type="text" id="username" name="username"  placeholder="Username"/><br />
        </div>
        <div>
         
          <input type="password" id="password" name="password" placeholder="Password"/><br />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
    
    )
}

export default Login