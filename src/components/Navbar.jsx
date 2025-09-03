import React from "react";
import { Link } from "react-router-dom";


class Navbar extends React.Component {

render(){
    return (
        <nav style={{padding :10}}>
           <Link to='/'>Home</Link> 
            <Link to='/products' style={{marginLeft :10}}>Products</Link>
         </nav>
    )
}


}



export default Navbar