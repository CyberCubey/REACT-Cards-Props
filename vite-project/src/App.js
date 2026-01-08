import { Card } from "./components/Card";

function App() { const cardData = {
    title: "Mit Card",
    textContent: "Dette er indholdet af cardet.",
    footerContent: "Footer tekst her"
  };

  return (
    <>
      <Card data={cardData} />
    </>
  );

}


export default App;
