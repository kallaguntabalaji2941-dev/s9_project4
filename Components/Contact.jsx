import { useLocation,Link } from "react-router-dom"
function Contact(){
    const location = useLocation();
    return(
        <>
        <div className="head">
        <Link to="/">Main</Link> 
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>   
        <br></br></div> 
        <div className="maincontact">
        <h1>This is Contact page</h1>
        </div>
        <div className="contactdetails">
            <div className="contactimage">
                <img src=".jpg" alt="Contact"/>
            </div>
            <div className="mydetails">
                <div className="myname">
               <h2>Name: K.Balaji</h2> 
                </div>
               <div className="myname">
               <h2>Designation: Student</h2></div>
               <div className="myname">
                <h2>Id: 2500030018</h2></div>
                <div className="myname">
                <h2>Program: B.tech</h2></div>
                <div className="myname">
                <h2>Email:  2500030018@gmail.com</h2></div>
                <div className="myname">
                <h2>Phone: +91 9346553578</h2></div>
                <div className="myname">
                <h2>Address:  India</h2> </div>
                <p>My name is {location.state?.name}</p>

            </div>
        </div>
        </>
    )
}
export default Contact