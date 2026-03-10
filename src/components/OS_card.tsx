import { useState } from "react";

interface OS_Card {
  nome: string;
  defeito: string;
  modelo: string;
  is_done: boolean;
}

export function OS_Card({Carta}: {Carta: OS_Card}){
        const [isDone, setIsDone] = useState(Carta.is_done);

        return(
        <div className={`h-100 w-80 my-10 mx-5 inline-block rounded-2xl bg-purple-200
        ${isDone ? 'opacity-20' : 'opacity-100'} text-center text-3xl`}>
                <Text escrita="OS"/>
                <Text escrita={Carta.nome}/>
                <Text escrita={Carta.modelo}/>
                <Text escrita={Carta.defeito}/>
                <Button_Card is_active = {isDone} onClick={() => setIsDone(!isDone)}/>
        </div>
        );
}

function Text({escrita}: {escrita:string}){
    return(
        <p className="my-5 text-gray-500" >
            {escrita}
        </p>
      )
}

export function Button_Card({is_active, onClick}: {is_active:boolean; onClick: () => void}){
    return(
        <button onClick={onClick} className={`${is_active ? "bg-red-400 hover:bg-red-600" : "bg-green-400 hover:bg-green-700" }
                                                 h-20 w-20 rounded-2x`}>
            {is_active ? '❌' : '✅'}
        </button>
    )
}


