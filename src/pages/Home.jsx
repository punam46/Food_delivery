import { useContext } from 'react';
import { RxCross1 } from "react-icons/rx";
import { useSelector } from 'react-redux';
import { default as Categories } from '../Category';
import Card from '../components/Card';
import Card2 from '../components/Card2.jsx';
import Nav from '../components/Nav';
import { toast } from 'react-toastify';
import { dataContext } from '../context/UserContext.jsx';
import { food_items } from '../food.js';

const Home = () => {
  const { cate, setCate, input, setInput, showCart, setShowCart } = useContext(dataContext);

  // Filter food items by category
  function filter(category) {
    if (category === "All") {
      setCate(food_items);
    } else {
      const newList = food_items.filter(
        (item) => item.food_category === category
      );
      setCate(newList);
    }
  }

  // Cart state from Redux
  const items = useSelector(state => state.cart);

  // Cart totals
  const subtotal = items.reduce((total, item) => total + item.qty * item.price, 0);
  const deliveryFee = 20;
  const taxes = Number(((subtotal * 0.5) / 100).toFixed(2));
  const total = Math.floor(subtotal + deliveryFee + taxes);

  return (
    <div className="bg-white w-full min-h-screen">
      <Nav />

      {!input && (
        <div className="flex flex-wrap justify-center items-center gap-5 w-full mt-5">
          {Categories.map((item, index) => (
            <div
              key={index}
              className="w-[140px] h-[150px] bg-white flex flex-col items-start gap-5 p-5 justify-start text-[20px] font-semibold rounded-lg shadow-xl cursor-pointer transition-all duration-200 hover:bg-fuchsia-200"
              onClick={() => filter(item.name)}
            >
              {item.name}
              {item.icon}
            </div>
          ))}
        </div>
      )}

      {/* Food Cards */}
      <div className="w-full flex flex-wrap gap-5 px-5 justify-center items-center pt-8 pb-8">
        {cate.length > 1 ? 
          cate.map((item, index) => (
            <Card
              key={index}
              name={item.food_name}
              image={item.food_image}
              price={item.price}
              id={item.id}
            />
          ))
        :<div className='text-center font-semibold text-2xl'>No Dish Found</div>}
      </div>

      {/* Slide-in Cart Panel */}
      <div className={`w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 overflow-auto ${showCart ? "translate-x-0" : "translate-x-full"}`}>
        <header className="w-full flex justify-between items-center">
          <span className="text-fuchsia-800 font-semibold">Order items</span>
          <RxCross1 className="w-[20px] h-[20px] cursor-pointer text-[18px]" onClick={() => setShowCart(false)} />
        </header>
        {items.length > 0 ?
          <>
            {/* Cart Items */}
            <div className="w-full mt-8 flex flex-col gap-8">
              {items.map((item) => (
                <Card2
                  key={item.id}
                  name={item.name}
                  price={item.price}
                  image={item.image}
                  id={item.id}
                  qty={item.qty}
                />
              ))}
            </div>

            {/* Price Breakdown */}
            <div className="w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8">
              <div className="w-full flex justify-between items-center font-semibold">
                <span className="text-lg text-gray-600">SubTotal</span>
                <span className="text-fuchsia-800 text-lg">Rs{subtotal} -/</span>
              </div>

              <div className="w-full flex justify-between items-center font-semibold">
                <span className="text-lg text-gray-600">Delivery Fee</span>
                <span className="text-fuchsia-800 text-lg">Rs{deliveryFee} -/</span>
              </div>

              <div className="w-full flex justify-between items-center font-semibold">
                <span className="text-lg text-gray-600">Taxes</span>
                <span className="text-fuchsia-800 text-lg">Rs{taxes} -/</span>
              </div>
            </div>

            {/* Total & Order Button */}
            <div className="w-full flex flex-col gap-4 p-9 ">
              <div className="w-full flex justify-between items-center font-semibold">
                <span className="text-2xl text-gray-600">Total</span>
                <span className="text-fuchsia-800 text-lg">Rs{total} -/</span>
              </div>
              <button className="w-full p-3 bg-fuchsia-300 rounded-lg font-bold hover:bg-fuchsia-900 transition-all" onClick={()=>{toast.success("Order is placed...")}}>
                Place Order
              </button>
            
            </div>
          </> :
          <div className='text-center font-semibold text-2xl'>Empty Cart</div>}
        </div>
        
    </div>
  );
};

export default Home;
