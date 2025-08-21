import AnchorLink from "react-anchor-link-smooth-scroll"
import React from "react"
import { frompage } from "./types"
import { motion, } from "framer-motion"                 
type Props = {
  children:React.ReactNode,
  setselectedpage:(value:frompage)=>void
}

const AnchorButton = (props: Props) => {
  return (
      <motion.div whileTap={{scale:0.8  }
       
      }>
        <AnchorLink 
        className="rounded-md drop-shadow-lg/40 hover:text-white bg-emerald-500 py-2 px-2 transform duration-300 ease-in-out  hover:bg-rose-500 shadow-2xl"
        href={`#${frompage.ContactUs}`}
        onClick={()=> props.setselectedpage(frompage.ContactUs)}
        >{props.children} 
        </AnchorLink>
  </motion.div>
  )
}

export default AnchorButton