'use client'
import { useState } from "react";
import type { MouseEventHandler } from "react"
import { LazyImage } from "./components/RandomFox"
import { random } from "lodash"

const myRandom = () => random(1, 123);
const generateId = () => Math.random().toString(36).substring(2, 9);


export default function Home() {

  const [images, setImages] = useState<Array<IFoxImageItem>>([])

  const addNewFox: MouseEventHandler<HTMLButtonElement> = (event) => {

    event.preventDefault()

    const newImageItem: IFoxImageItem = { id: generateId(), url: `https://randomfox.ca/images/${myRandom()}.jpg` }

    setImages([
      ...images,
      newImageItem
    ])
  }

  return (
    <div >
      <main className="flex flex-col items-center gap-4" >
        <h1 className="text-3xl font-bold   mt-10">FOX RANDOM LOOKER</h1>

        <button onClick={addNewFox} className="px-4 py-2 rounded-lg bg-[#5b9153] text-white font-medium hover:bg-blue-700 transition-colors ">Add new fox</button>
        {
          images.map(({id, url}) => (
            <div key={id} className="p-4">
              <LazyImage src={url} width={320} 
                height="auto" onClick={() => console.log("Click")} />
            </div>
          ))
        }
      </main>
    </div>
  );
}
