import { ImgHTMLAttributes, useEffect, useRef, useState } from "react"




type LazyImages = {
    src: string,
    onLazyLoad?: (imgNode: HTMLImageElement) => void
}

type ImageNative = ImgHTMLAttributes<HTMLImageElement>

type Props = LazyImages & ImageNative


const onLazyLoad = () => {
    console.log("cargo");
    
}

export const LazyImage = ({ src, onLazyLoad, ...imageProps }: Props): JSX.Element => {
    const node = useRef<HTMLImageElement>(null)
    const [source, setSource] = useState<string>("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjMyMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB2ZXJzaW9uPSIxLjEiLz4=")
    const [isLoaded, setIsLoaded] = useState(false)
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
            if (isLoaded && onLazyLoad) {
                onLazyLoad(node.current)
            }
        }



        return () => {
            observer.disconnect()
        }
    }, [src, onLazyLoad])


    return <img
        ref={node}
        src={source}
        onLoad={() => setIsLoaded(true)}
        className="rounded bg-gray-300"
        {...imageProps}
    />
}

