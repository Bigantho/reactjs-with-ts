'use client'
import { useState } from "react";
import {RandomFox} from "./components/RandomFox"

const random = () => Math.floor(Math.random() * 123) + 1;

export default function Home() {

  const [images, setImages] = useState<Array<string>>([
    `https://randomfox.ca/images/${random()}.jpg`,
    `https://randomfox.ca/images/${random()}.jpg`,
    `https://randomfox.ca/images/${random()}.jpg`,
  ])

  return (
    <div >
      <main >
          <h1 className="text-3xl font-bold underline">VIVA EL FMLN</h1>
         {
          images.map((image, i) => (
            <div key={i} className="p-4">
               <RandomFox image={image}/>
            </div>
          ))
         }
      </main>
    </div>
  );
}
