import {RandomFox} from "./components/RandomFox"

const random = () => Math.floor(Math.random() * 123) + 1;

export default function Home() {
  return (
    <div >
      <main >
          <RandomFox image={`https://randomfox.ca/images/${random()}.jpg`}/>
          <h1 className="text-3xl font-bold underline">VIVA EL FMLN</h1>
      </main>
    </div>
  );
}
