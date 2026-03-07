export function Input({escrita}: {escrita:string}){
    return(
        <input type="text" id="nome" placeholder= {escrita} required 
        className="h-20 w-80 my-10 mx-5 inline bg-purple-100 rounded-2xl text-center
        text-3xl" />
    )
}

export function Button_Input(){
    return(
        <button className="h-20 w-20 my-10 mx-5 inline bg-purple-100 rounded-2xl text-center text-3xl
        hover:bg-purple-300">
            ✅
        </button>
    )
}
