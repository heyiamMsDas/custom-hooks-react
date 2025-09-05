
import { useState } from "react";
import useDebounce from "./hooks/useDebounce";


function App(){
  const [text , setText ]  = useState("")  ;
  const debounceText = useDebounce(text , 500) ;

  return (

    <div>
      <input type="text" value={text} onChange={(e)=> setText(e.target.value)} />
      <p>Immediate : {text}</p>
      <p>Debounced :{debounceText} </p>


    </div>


  )



}

export default App  ; 
