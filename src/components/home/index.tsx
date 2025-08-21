import { frompage } from "@/shared/types"
import Usemediaquery from "@/hooks/Usemediaquery";
import AnchorButton from "@/shared/AnchorButton"
import HomePageText from "@/assets/HomePageText.png";
import HomePageGraphic from "@/assets/HomePageGraphic.png";
import SponsorRedBull from "@/assets/SponsorRedBull.png";
import SponsorForbes from "@/assets/SponsorForbes.png";
import SponsorFortune from "@/assets/SponsorFortune.png";

import AnchorLink from "react-anchor-link-smooth-scroll";
import { motion } from "framer-motion";


type Props = {
    setselectedpage: (value: frompage) => void
}
const Home = (props: Props) => {
    const isabove = Usemediaquery("(min-width:1060px)")
      const flexbetween = "flex items-center  justify-between"
    return (
        <>
            <section id="home" className="gap-16 bg-fuchsia-200 py-10   md:pb-5">

                <div className="md:flex w-5/6 max-md:mt-20 items-center justify-center mx-auto">
                    {/* header  */}

                    <motion.div className="z-10 mt-20 md:mt-10 md:basis-2/4"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once:true, amount:0.5}}
                    transition={{duration:0.8}}
                    variants={
                        {
                            hidden:{opacity:0,x:-50},
                            visible:{opacity:1,x:0}
                        }
                    }
                    >
                        {/* semi header */}
                        <div className="relative ">
                            
                            <div className={`before:absolute before:z-[-1] before:-top-20 before:left before: lg:before:content-[url(@/assets/EvolveText.png)] `}>
                                <img src={HomePageText} alt="text " className="z-20" />
                            </div>
                        </div>
                          <p  className="my-8 text-lg max-md:text-md">
              Unrivaled Gym. Unparalleled Training Fitness Classes. World Class
              Studios to get the Body Shapes That you Dream of.. Get Your Dream
              Body Now.
            </p>
                   
                    <motion.div className="flex"
                     initial="hid"
                     whileInView="view"
                     viewport={{once:true,amount:0.8}}
                     transition={{duration:0.8, delay:0.4}}
                     variants={
                        {
                            hid:{opacity:0 ,x:-50},
                            view:{opacity:1,x:0}
                        }
                     }
                    >
                        <AnchorButton  setselectedpage={props.setselectedpage}>Join Now</AnchorButton>
                        <AnchorLink href={`#${frompage.ContactUs}`} className="hover:text-red-500 underline mx-4 text-sm text-red-400 ">Learn more</AnchorLink>
                    </motion.div>
                     </motion.div>
               

                <div className="z-10  lg:ml-20"    >
                    {/* img */}
                    
                  
                        <img src={HomePageGraphic} alt="img" />
                </div>
                </div>
              
                {isabove && (
        <div className=" " >
          <div >
            <div className={`${flexbetween} mx-30 h-[100px] `} >
              <img alt="redbull-sponsor" src={SponsorRedBull} />
              <img alt="forbes-sponsor" src={SponsorForbes} />
              <img alt="fortune-sponsor" src={SponsorFortune} />
            </div>
          </div>
          </div>)
          }

            </section>

        </>

    )
}

export default Home