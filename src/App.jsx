// import React, { useEffect, useState } from "react";

// export default function App() {
//   const [count, setcount] = useState(0);
//   const [price, setprice] = useState(0);

//   function incHandler() {
//       setcount(count + 1);
//   }
//   function decHandler() {
//     setcount(count - 1  );
//   }
//   useEffect(
//     () => {
//     setprice(count*500)

//   },
//   [count]   // defendency 
// )
  
//   return (
//     <div className="count">
//       <button onClick={incHandler}>+</button>
//       <h2>{count}-c</h2>
//       <h2>{price}-p</h2>

//       <button onClick={decHandler}>-</button>
//     </div>
//   );
// }




import React from "react";
import Products from "./Product";

export default function App(){
    return(
<Products/>        
    )
}