import { Body, Banner } from "./components/body";
import { Input, Button_Input } from "./components/input";
import { OS_Card } from "./components/OS_card";

export function App() {
  return (
    <h1>
      <Body>
        <Banner />
          <div className="flex items-center justify-center">
            <Input escrita="Nome do cliente:"/>
            <Input escrita="Modelo:"/>
            <Input escrita="Defeito:"/>
            <Button_Input/>
          </div>

         <OS_Card nome="Gustavo" modelo="Iphone 15" defeito="tela quebrada" is_done={false}/>
         <OS_Card nome="Maria" modelo="Iphone 14" defeito="nao liga" is_done={false}/>
      </Body>
    </h1>
  )
}