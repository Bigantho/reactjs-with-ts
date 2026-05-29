'use client'
import { useState } from "react";
import type { MouseEventHandler } from "react"
import { LazyImage } from "./components/RandomFox"

const random = () => Math.floor(Math.random() * 123) + 1;
const generateId = () => Math.random().toString(36).substring(2, 9);

type ImageItem = { id: string, url: string }

export default function Home() {

  const [images, setImages] = useState<Array<ImageItem>>([])

  const addNewFox: MouseEventHandler<HTMLButtonElement> = (event) => {

    event.preventDefault()

    const newImageItem: ImageItem = { id: generateId(), url: `https://randomfox.ca/images/${random()}.jpg` }

    setImages([
      ...images,
      newImageItem
    ])
  }

  return (
    <div >
      <main >
        <h1 className="text-3xl font-bold underline">VIVA EL FMLN</h1>

        <button onClick={addNewFox} className="button">Add new fox</button>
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
