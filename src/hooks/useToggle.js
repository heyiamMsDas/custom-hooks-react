import { useState } from "react";


function useToggle() {



    const [value , setValue] = useState(false) ;

    function toggle() {
        setValue((c) => !c) ;
    }

    function setFalse() {
        setValue(false) ;
    }
    function setTrue(){
        setValue(true) ;
    }

    return [value , toggle , setTrue , setFalse] ;


}

export default useToggle ;