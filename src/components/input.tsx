export function Input({escrita, value, onChange}: {escrita:string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }){
    return(
        <input type="text" value={value} placeholder={escrita} required onChange={onChange}
        className="h-20 w-80 my-10 mx-5 inline bg-purple-100 rounded-2xl text-center
        text-3xl" />
    )
}

export function Button_Input({onClick}: {onClick: () => void}){
    return(
        <button onClick={onClick} className="h-20 w-20 my-10 mx-5 inline bg-purple-100 rounded-2xl text-center text-3xl
        hover:bg-purple-300">
            ✅
        </button>
    )
}


