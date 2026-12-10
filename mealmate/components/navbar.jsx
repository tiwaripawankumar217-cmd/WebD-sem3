
 export function Navbar(){
    const val =["Recipes" ,"Favourite" ,"Planner" ,"Pantry" ,"Grocery","Nutrition", "AI Chef"]
    return (
        <>
        <div className=" h-24 grid grid-cols-12 gap-4">
            <div className=" col-span-2 bg-amber-500 p-4"></div>
            <div className ="col-span-8 flex bg-amber-200">
                {val.map((item,key)=>(
                    <h4 key ={key}> {item}</h4>
                ))}
            </div>
            <div className="col-span-2 bg-amber-950"></div>
        </div>

        </>
    )
}