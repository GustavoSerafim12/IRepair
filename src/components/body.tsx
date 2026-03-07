import { type ReactNode } from "react";

type BodyProps = { children: ReactNode};

export function Body({children}: BodyProps) {
    return (
        <div className="min-h-screen w-full bg-purple-400 flex flex-col">
            {children}
        </div>
    );
}

export function Banner() {
    return(
        <div className ="h-70 w-full bg-purple-800 flex items-center text-center justify-center">

            <p className = "text-yellow-500 text-9xl font-bold font-serif">
                IRepair
            </p>      
        </div>
    )
}


