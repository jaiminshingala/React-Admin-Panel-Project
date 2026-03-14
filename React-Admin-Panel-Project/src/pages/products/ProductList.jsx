import React,{useEffect} from "react";
import {useDispatch,useSelector} from "react-redux";
import {fetchProducts} from "../../features/products/productSlice";

function ProductList(){

 const dispatch = useDispatch();
 const {items} = useSelector(state=>state.products);

 useEffect(()=>{
   dispatch(fetchProducts());
 },[dispatch]);

 return(

  <div>

   <h2>Products</h2>

   <table border="1">

    <thead>
     <tr>
      <th>Name</th>
      <th>Price</th>
     </tr>
    </thead>

    <tbody>
     {items.map((p)=>(
      <tr key={p.id}>
       <td>{p.name}</td>
       <td>{p.price}</td>
      </tr>
     ))}
    </tbody>

   </table>

  </div>
 )
}

export default ProductList;