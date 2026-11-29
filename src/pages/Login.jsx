import '../css/login.css'
import logo from '../assets/logo.png'
import { useState } from 'react'
import { signup, login} from '../firebase'
import netflix_spinner from '../assets/netflix_spinner.gif'

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading,setLoading] = useState(false);
  const user_auth = async(e)=>{
    e.preventDefault();
    setLoading(true);
    if(signInState ==="Sign In"){
        await login(email, password);
    }else{
        await signup(name,email,password);
    }
    setLoading(false);
  }

  const [signInState,setSignInState] = useState('Sign In');
  const handleLogin = ()=>{
    if(signInState ==='Sign In') setSignInState('Sign Up')
    else setSignInState('Sign In')
  }

  return (
    loading ? <div className="login-spinner">
        <img src={netflix_spinner} alt="" />
    </div> : 
    <div className='login'>
      <img src={logo} alt="netflix logo" className="logo" />
      <div className='login-form'>
        <h1>{signInState}</h1>
        <form className="form-inputs">
            {signInState ==="Sign In" ? <></> : <input value={name} onChange={(e)=>{setName(e.target.value)}} type="text" placeholder='Your Name' /> }            
            <input value={email} onChange={(e)=>{setEmail(e.target.value)}} type="email" placeholder='Email' />
            <input value={password} onChange={(e)=>{setPassword(e.target.value)}} type="password" placeholder='Password' />
            <button onClick={user_auth} type='submit'>{signInState}</button>
            <div className="form-help">
                <div className="remember">
                    <input type='checkbox'/>
                    <label htmlFor=''>Remember Me</label>
                </div>
                <p>Need Help?</p>
            </div>
        </form>
        <div className="form-switch">
            {signInState === 'Sign In' ? <p>New to Netflix? <span onClick={handleLogin}>Sign Up Now</span></p>
            : <p>Already have account? <span onClick={handleLogin}>Sign In Now</span></p> }         
            
        </div>
      </div>
    </div>
  )
}

export default Login
