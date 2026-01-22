import { Link, useLocation } from "react-router-dom"
import "../components/styles.css"
function About(){
    const location = useLocation();
    return(
       <>
               <div className="head">
               <Link to="/">Main</Link> 
               <Link to="/home">Home</Link>
               <Link to="/about">About</Link>
               <Link to="/contact">Contact</Link>
               <br></br>
               <h1>This is the About
                !</h1>
                <p>Im belong to ----{location.state?.course}</p>
               </div>        
               </>
    )
}

export default About