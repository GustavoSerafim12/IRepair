import { ReactNode } from "react";

type BodyProps = { children: ReactNode};

export function Body({children}: BodyProps) {
    return (
        <div className="h-screen w-full bg-purple-400">
            {children}
        </div>
    );
}

export function Banner() {
    return(
        <div className ="h-70 w-full bg-purple-600 flex items-center text-center justify-center">

            <p className = "text-yellow-400 text-9xl font-bold font-serif">
                IRepair
            </p>      
        </div>
    )
}

export function Input({escrita}: {escrita:string}){
    return(
        <input type="text" id="nome" placeholder= {escrita} required 
        className="h-25 w-100 my-10 mx-5 inline bg-purple-100 rounded-2xl text-center
        text-3xl" />
    )
}



