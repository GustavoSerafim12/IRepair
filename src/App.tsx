import { Body, Banner, Input } from "./components/body";

export function App() {
  return (
    <h1>
      <Body>
        <Banner />
          <div className="flex items-center justify-center">
            <Input escrita="texto1"/>
            <Input escrita="texto2"/>
            <Input escrita="texto3"/>
          </div>
      </Body>
    </h1>
  )
}