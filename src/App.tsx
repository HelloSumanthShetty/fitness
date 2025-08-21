import Navbar from "@/components/navbar/Index"
import { useState, useEffect } from "react"
import { frompage } from "@/shared/types"
import Home from "@/components/home/index"

const App = () => {

  const [selectedpage, setselectedpage] = useState<frompage>(frompage.Home)
  const [isontop, setisontop] = useState<Boolean>(true)
  useEffect(() => {

    const handlescoll = () => {
      if (window.scrollY === 0) {
        console.log("hi")
        setisontop(true)
        setselectedpage(frompage.Home)
 
      }
      else {
        setisontop(false)

      }
        
    }
      
    
      window.addEventListener("scroll", handlescoll)
      return () => { window.removeEventListener("scroll", handlescoll) }
  },[])
  //console.log(isontop)
  return (

    <div className="min-h-screen w-screen font-dm bg-fuchsia-200">
      <div>
        <Navbar isontop={isontop} selectedpage={selectedpage} setselectedpage={setselectedpage}></Navbar>
      </div>
      <Home setselectedpage={setselectedpage} ></Home>
    </div>
  )
}

export default App   