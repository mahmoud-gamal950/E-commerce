import { createContext,  useState } from "react";
import { useEffect } from "react";

export const UserContext = createContext();

export default function UserContextProvider({ children }) {
    const [isLogin, setLogin] = useState(null);

    // during refresh, isLogin = 'userToken' is constant
     
    useEffect( ()=>{
        if(localStorage.getItem('userToken') !== null){
            setLogin(localStorage.getItem('userToken'))  
        }

    }, [])


     useEffect( ()=>{
        if(localStorage.getItem('userToken') !== null){
            setLogin(localStorage.getItem('userToken'))  
        }
     } , [] )


    return (
        <UserContext.Provider value={{ isLogin, setLogin }}>
            {children}
        </UserContext.Provider>
    );
}