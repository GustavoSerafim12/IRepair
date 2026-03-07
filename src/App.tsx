import { Body, Banner } from "./components/body";
import { Input, Button_Input } from "./components/input";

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
      </Body>
    </h1>
  )
}