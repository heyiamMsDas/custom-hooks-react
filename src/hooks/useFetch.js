import { useState , useEffect } from "react";

function useFetch(url){
     const [data , setData] = useState(null) ;
    const [error , setError] = useState(null) ;
    const [loading , setLoading] = useState(true) ; 

useEffect(() => {
async function dataFetch() {
    setLoading(true) ;
    try{
      const res = await fetch(url) ;
      if(!res.ok) {
        throw new Error("Network response was not ok!") ;
      }
      const data = await res.json() ;
      setData(data) ;
      setError(null) ;

    }
    catch(error) {
        setError(error.message) ;
        setData(null) ;
    }
    finally{
        setLoading(false) ;
    }
  }
  if(url) {
    dataFetch() ;
  }
}, [url]) ;
return {data ,error , loading} ;
}
export default useFetch ;

