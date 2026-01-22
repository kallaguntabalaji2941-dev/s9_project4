import { Link } from "react-router-dom"
import "../components/styles.css"

function Master(){
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home" >Home</Link>
        <Link to="/about" state={{course: "CSE" }}>About</Link>
        <Link to="/contact" state={{name: "Balaji"}}>Contact</Link>
        <br></br></div>
        <div className="main">
        <h1>This is the main page u know!!!!</h1>
        </div>        
        </>
    )
}

export default Master