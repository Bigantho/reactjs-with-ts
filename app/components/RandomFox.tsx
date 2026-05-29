import { ImgHTMLAttributes, useEffect, useRef, useState } from "react"




type LazyImages = {
    src: string
}

type ImageNative = ImgHTMLAttributes<HTMLImageElement>

type Props = LazyImages & ImageNative

export const LazyImage = ({ src , ...imageProps}: Props): JSX.Element => {
    const node = useRef<HTMLImageElement>(null)
    const [source, setSource] = useState<string>("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2ZXJzaW9uPSIxLjEiLz4=")

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setSource(src)
                }
            })
        })

        if (node.current) {
            observer.observe(node.current)
        }

        return () => {
            observer.disconnect()
        }
    }, [src])


    return <img
        ref={node}
        src={source}
        className="rounded bg-gray-300"
        {...imageProps}
    />
}

