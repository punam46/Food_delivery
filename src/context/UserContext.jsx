import { createContext, useState } from 'react';
import { food_items } from '../food.js'; // 👈 required if default state is food_items

export const dataContext = createContext();

function UserContext({ children }) {
  const [cate, setCate] = useState(food_items);
  const [input, setInput] = useState("");
  const [showCart,setShowCart]=useState(false)

  const contextValue = {
    cate,
    setCate,
    input,
    setInput,
    showCart,
    setShowCart
  };

  return (
    <dataContext.Provider value={contextValue}>
      {children}
    </dataContext.Provider>
  );
}

export default UserContext;
