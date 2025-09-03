import { useParams } from "react-router-dom";



export function withRouter (Component) {
    return function Wrapper(props) {
        
        const params = useParams(); // extra logic 
        
         return <Component {...props} params={params} />
        
    }
}