
import { useState, useEffect } from "react";

// const useMediaQuery = (query: string) => {
//   const [matches, setMatches] = useState(false);

//   useEffect(() => {
//     const media = window.matchMedia(query);
//     if (media.matches !== matches) {
//       setMatches(media.matches);
//     }
//     const listener = () => setMatches(media.matches);
//     window.addEventListener("resize", listener);
//     return () => window.removeEventListener("resize", listener);
//   }, [matches, query]);

//   return matches;
// };

// export default useMediaQuery; 

const Usemediaquery = (query:string) => {
  const [Matches,setMatches]=useState<boolean>(false)

 useEffect(()=>{
      const media=window.matchMedia(query)
      console.log(media)
    if(media.matches!=Matches) setMatches(media.matches)
 const listeners=() =>setMatches(media.matches)
        window.addEventListener("resize",listeners)
    return()=>window.removeEventListener("resize",listeners)

    },[Matches,query])
     return Matches
}

export default Usemediaquery
