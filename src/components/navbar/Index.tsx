import { Bars3Icon, } from "@heroicons/react/16/solid"
import Logo from "@/assets/Logo.png"
import Link from "@/components/navbar/Link"
import { frompage } from "@/shared/types"
import Usemediaquery from "@/hooks/Usemediaquery"
import { useState } from "react"
import AnchorButton from "@/shared/AnchorButton"

type Props = {
  isontop:Boolean
  selectedpage: frompage,
  setselectedpage: (value: frompage) => void
}

const Navbar = (props: Props) => {
  const flexbetween = "flex items-center  justify-between"
  const isabove = Usemediaquery("(min-width:1060px)")
  //console.log(isabove)
  const [showpages, setshowpages] = useState<boolean>(false)
  //console.log(showpages)
  const inhomepage=props.isontop?"tranfrom transition-transform translate-y-2 duration-400 ease-in-out":"bg-rose-400 left-25 text-white drop-shadow-xl/50  fixed tranform transition-transform translate-y-5 duration-1000 opacity-90 ease-in-out top-2 "
  return (
    <>
    <nav className="">
      <div className={`${flexbetween} relative top-0 z-20  w-full py-4  `}>

        {isabove ? (<div className={`${flexbetween}  ${inhomepage}  z-30 text-neutral-600 mx-auto p-5 rounded-md   w-6/7 `}>

          <div className={`${flexbetween}  top-0  gap-16 `}>
            <img src={Logo} alt="logo" />
            <Link page="Home" selectedpage={props.selectedpage} setselectedpage={props.setselectedpage} />
            <Link page="Benefits" selectedpage={props.selectedpage} setselectedpage={props.setselectedpage} />
            <Link page="Our Class" selectedpage={props.selectedpage} setselectedpage={props.setselectedpage} />
            <Link page="Contact Us" selectedpage={props.selectedpage} setselectedpage={props.setselectedpage} />

          </div>

          {/* rightside */}
          <div className={`${flexbetween} gap-8 font-semibold cursor-pointer`}>
            <li className="list-none text-red-700">Sign Up</li>
            <AnchorButton setselectedpage={props.setselectedpage} >Become a Member</AnchorButton>
          </div>



        </div>) : (
          <>
          <div className={`flex relative top-0   w-full `}>
            <div className="flex  px-4 drop-shadow-xl/30 opacity-90 fixed top-0  items-center w-full h-15 bg-pink-300 ">
            <img src={Logo} alt="logo" className="h-6" />
            </div>
            <button className=" px-4 fixed z-40 right-3" onClick={() => setshowpages(prev => !prev)} >

              <Bars3Icon className={`${showpages ? `transform duration-500 ease-in-out rotate-60  ` : `tranform duration-500  `}   h-8 w-8  bg-rose-300 p-1 rounded-full text-black mr-auto`} ></Bars3Icon>
            </button>
            </div>
            {/* for moblie */}
            {!isabove &&   (
              <div className={`fixed z-20 h-full w-[200px]  bg-pink-400 flex transform transition-transform ${showpages?`translate-x-0`:`translate-x-full`} duration-1000 p-15 ease-in-out justify-end bottom-0 right-0 ` }>
                <div className="flex flex-col gap-10 text-white top-20 ">
                  <Link page="Home" selectedpage={props.selectedpage} setselectedpage={props.setselectedpage} />
                  <Link page="Benefits" selectedpage={props.selectedpage} setselectedpage={props.setselectedpage} />
                  <Link page="Our Class" selectedpage={props.selectedpage} setselectedpage={props.setselectedpage} />
                  <Link page="Contact Us" selectedpage={props.selectedpage} setselectedpage={props.setselectedpage} />
                </div>
              </div>
            )}

          </>
        )}
      </div>

    </nav>
    
</>
  )
}

export default Navbar