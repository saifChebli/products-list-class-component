import React, { Component } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom';

 function withRouter (Component) {
    return function Wrapper(props) {
        
        const params = useParams(); // extra logic 
        
         return <Component {...props} params={params} />
        
    }
}


 class ProductDetails extends React.Component {

     constructor(props){
        super(props)
        this.state = {
            product : null,
            loading : true
        }
     }
     
     componentDidMount(){
       const { id } = this.props.params
       // const id = this.props.match.params.id // react-router-dom v5
       axios.get(`https://fakestoreapi.in/api/products/${id}`)
       .then(response => {
          this.setState({
            product : response.data.product,
            loading : false  
          })
       }).catch(err => {
          console.log(err)
       })
      }
      
      
      
      render() {
        
        if (this.state.loading) return <p>Loading ...</p>
        
        const { product } = this.state
    return (
      <div>
        <h1>{product.title}</h1>
        <img src={product.image} alt={product.title} />
        <p>{product.description}</p>
        <h3>${product.price}</h3>
      </div>
    )
  }
}


export default withRouter(ProductDetails)