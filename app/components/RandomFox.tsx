import { useEffect, useRef, useState } from "react"




type Props = {
    image: string
}

export const RandomFox = ({ image }: Props): JSX.Element => {
    const node = useRef<HTMLImageElement>(null)
    const [source, setSource] = useState<string>("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2ZXJzaW9uPSIxLjEiLz4=")    

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setSource(image)
                }
            })
        })

        if (node.current) {
            observer.observe(node.current)
        }

        return () => {
            observer.disconnect()
        }
    }, [image])


    return <img ref={node} width={320} height="auto" src={source} className="rounded bg-gray-300" />
}

