import { GiChickenOven } from "react-icons/gi";
import { LuLeafyGreen } from "react-icons/lu";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { AddItem } from "../redux/cardSlice";
const Card = ({ name, image, id, price, type }) => {
  const dispatch=useDispatch()
  return (
      <div className="w-[300px] h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-fuchsia-900">
          <div className="w-[100%] h-[60%] overflow-hidden rounded-lg">
              <img src={image} className="object-cover"/>
          </div>
          <div className="text-2xl font-semibold">
        {name}     
          </div>
          <div className="w-full flex justify-between items-center">
              <div className="text-lg font-bold text-fuchsia-800">Rs {price}-/</div>
              <div className="flex justify-center items-center gap-2 text-fuchsia-800 text-lg font-semibold">{type === "veg" ? <LuLeafyGreen /> : <GiChickenOven />}<span>{type}</span></div>
          </div>
      <button className="w-full p-3 bg-fuchsia-300 rounded-lg font-bold  hover:bg-fuchsia-900 transition-all" onClick={() =>{ dispatch(AddItem({ id: id, name: name, price: price, image: image, qty: 1 }))
         toast.success("item added")}
      }>Add to Dish</button>
      </div>


      
  )
}

export default Card