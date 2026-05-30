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

  const clearFoxes: MouseEventHandler<HTMLButtonElement> = (event) => {
    event.preventDefault()

    setImages([])
  }

  return (
    <div >
      <main className="flex flex-col items-center gap-4  m-10" >
        <div className="border-2 border-dashed text-center w-full">
          <h1 className="text-3xl font-bold   mt-10">FOX RANDOM LOOKER</h1>

          <div className="flex gap-4 justify-center mb-10 mt-2">
            <button onClick={addNewFox} className="px-4 py-2 rounded-lg bg-[#5b9153] text-white font-medium hover:bg-[#7bb072] transition-colors ">Add new fox</button>
            <button onClick={clearFoxes} className="px-4 py-2 rounded-lg bg-[#505e4a] text-white font-medium hover:bg-[#5b9153] hover:scale-101 transition-colors ">Clear foxes</button>
          </div>

          <div className="columns-5 gap-5">
            {
              images.map(({ id, url }) => (
                <div key={id} className="p-4">
                  <LazyImage
                    src={url}
                    width={320}
                    height={400}
                    onClick={() => console.log("Click")} />
                </div>
              ))
            }
          </div>

        </div>
        <label className="text-lg"> Developed by: <span className="font-bold"> Anthony Alexander Vasquez Iraheta</span></label>
      </main>
    </div>
  );
}
