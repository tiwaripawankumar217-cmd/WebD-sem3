
import { useContext } from "react"
import { counterContext } from "../context/context"


export default function Compo2(){

    const counter =useContext(counterContext)

    return (
<>
<h2>I am comp2  </h2>
</>

    )
}