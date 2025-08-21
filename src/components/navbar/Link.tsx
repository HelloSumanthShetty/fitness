import AnchorLink from "react-anchor-link-smooth-scroll"
import { frompage } from "@/shared/types"
type Props = {
      page:string,
      selectedpage:frompage,
      setselectedpage:(value:frompage)=>void

    }

const Link = (props: Props) => {
  
 const tolower=props.page.toLowerCase().replace(/ /g,"")as frompage
  // console.log(props.selectedpage)
  // console.log(tolower)
  return (
    
      <AnchorLink
      className={`${props.selectedpage===tolower?"text-indigo-600":" "} transition  font-semibold duration-500 ease-in-out  hover:text-black`}

      href={`#${tolower}`} onClick={()=>{props.setselectedpage(tolower)}}
      >
        {props.page}
      </AnchorLink>
  )
}

export default Link