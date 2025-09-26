import { FaHome } from "react-icons/fa";
import { GiFullPizza, GiHamburger, GiNoodles } from "react-icons/gi";
import { MdFreeBreakfast } from "react-icons/md";
import { TbSoupFilled } from "react-icons/tb";
import { TiThSmallOutline } from "react-icons/ti";

const Categories = [

    {
        id: 1,
        name: "All",
        icon:<TiThSmallOutline className="w-[60px] h-[60px] text-fuchsia-800"/>
        
    },

    {
        id: 2,
        name: "breakfast",
        icon:<MdFreeBreakfast className="w-[60px] h-[60px] text-fuchsia-800"/>
        
    },
     
    {
        id: 3,
        name: "soups",
        icon:<TbSoupFilled className="w-[60px] h-[60px] text-fuchsia-800"/>
        
    },

    {
        id: 4,
        name: "pasta",
        icon:<GiNoodles className="w-[60px] h-[60px] text-fuchsia-800" />
        
    },
    {
        id: 5,
        name: "main_course",
        icon:<FaHome className="w-[60px] h-[60px] text-fuchsia-800"/>
        
    },
    {
        id: 6,
        name: "pizza",
        icon:<GiFullPizza className="w-[60px] h-[60px] text-fuchsia-800" />
        
    },
    {
        id: 7,
        name: "burger",
        icon:<GiHamburger className="w-[60px] h-[60px] text-fuchsia-800"/>
        
    }
]

export default Categories;