// import { createContext, useEffect, useState } from "react";

// export let StoreContext = createContext();

// export default function StoreContextProvider(props) {
//   const initialCounter = localStorage.getItem('counter') ? parseInt(localStorage.getItem('counter')) : 0;
//   const [counter, setcounter] = useState(initialCounter);

//   useEffect(() => {
//     localStorage.setItem('counter', counter);
//   }, [counter]);

//   return (
//     <StoreContext.Provider value={{ counter, setcounter }}>
//       {props.children}
//     </StoreContext.Provider>
//   );
// }
