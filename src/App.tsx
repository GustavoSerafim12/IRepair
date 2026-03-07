import { Body, Banner } from "./components/body";
import { Input, Button_Input } from "./components/input";
import { OS_Card } from "./components/OS_card";
import { useState } from "react";

interface OS_Card {
  nome: string;
  defeito: string;
  modelo: string;
  is_done: boolean;
}


export function App() {

  const[nome, setNome] = useState("");
  const[modelo, setModelo] = useState("");
  const[defeito, setDefeito] = useState("");
  const[is_done, setIsDone] = useState(false);

  const[cards, setCards] = useState<OS_Card[]>([]);


 function criarCard(){
    if(!nome.trim() || !modelo.trim() || !defeito.trim()) return;

    const novoCard: OS_Card = {
      nome: nome,
      modelo: modelo,
      defeito: defeito,
      is_done: false,
    };

    setCards([...cards, novoCard]);

    setNome("");
    setModelo("");
    setDefeito("");
    setIsDone(!is_done);
  }

  return (
    <h1>
      <Body>
        <Banner />
          <div className="flex items-center justify-center">
            <Input value={nome} onChange={(e) => setNome(e.target.value)} 
              escrita="Nome do cliente:"/>
            <Input value={modelo} onChange={(e) => setModelo(e.target.value)}
              escrita="Modelo:"/>
            <Input value={defeito} onChange={(e) => setDefeito(e.target.value)}
              escrita="Defeito:"/>
            <Button_Input onClick ={criarCard} />
          </div>
          

          <div className="grid grid-cols-4">
            {cards.map((card) => (
              <OS_Card Carta={card}/>
            ))}
            
         </div>

      </Body>
    </h1>
  )
}