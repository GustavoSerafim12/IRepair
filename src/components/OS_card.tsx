interface OS_Card {
  nome: string;
  defeito: string;
  modelo: string;
  is_done: boolean;
}


export function OS_Card({Carta}: {Carta: OS_Card}){
    return(
    <div className={`h-100 w-80 my-10 mx-5 inline-block rounded-2xl bg-purple-200
    ${Carta.is_done ? 'opacity-20' : 'opacity-100'} text-center text-3xl`}>
        <Text escrita="OS"/>
        <Text escrita={Carta.nome}/>
        <Text escrita={Carta.defeito}/>
        <Text escrita={Carta.modelo}/>
        <Button_Card is_active = {Carta.is_done}/>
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

export function Button_Card({is_active}: {is_active:boolean}){
    return(
        <button className="h-20 w-20 rounded-2xl bg-green-400 hover:bg-green-700">
            {is_active ? '❌' : '✅'}
        </button>
    )
}
