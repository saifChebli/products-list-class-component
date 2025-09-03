import React from "react";
import axios from "axios";
import { Link } from "react-router-dom";


class Products extends React.Component {

    constructor(props){
        super(props)
        this.state = {
            products : [],
            loading : true,
            error : null
        }
    }

 // Lifecycle method : runs once after component is mounted

    componentDidMount(){
        axios.get('https://fakestoreapi.in/api/products') // axios return Promise
        .then(response => {
            // update state with products list
            this.setState({
                products : response.data.products,
                loading: false
            })
        }).catch(error => {
            this.setState({
                error : error.message,
                loading : false
            })
        })
    }

    render(){

        const { loading , error , products } = this.state

        if (loading) {
            return <h2>Loading Products ...</h2>
        }
        
        if(error){
            return <h2 style={{color: 'red'}}>Error : {error}</h2>
        }


        return (
            <div>
                <h1>Products List</h1>
                <ul>
                    {
                        products.map(product =>(
                                <li key={product.id}>
                                    <Link to={`/product/${product.id}`}>
                                        {product.title}
                                    </Link>
                                </li>
                        ))
                    }
                </ul>
                {/* <div className="products-container">
                    {
                        products.map(product => (
                            <div key={product.id} className="product-card">
                                <img src={product.image} alt={product.title} />
                                <h3>{product.title}</h3>
                                <p>💲{product.price}</p>
                            </div>
                        ))
                    }
                </div> */}
            </div>
        )
    }
} 


export default Products