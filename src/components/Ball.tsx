import { useEffect, useRef, useState } from "react";

type BallProps = {
    radius: number;
    color: string;
    onClick: () => void
}

type Vector2D = {
    x: number;
    y: number;
}

export default function Ball({
    radius,
    color,
    onClick
}: BallProps) {
    const [{ x, y }, setCoordinates] = useState<Vector2D>({ x: window.innerWidth / 2 + radius + Math.floor((Math.random() - 0.5) * 500), y: 200 })
    let v = useRef<Vector2D>({ x: 10 * (Math.random() < 0.5 ? -1 : 1), y: 0 });

    useEffect(() => {
        setTimeout(() => {

            if (x + radius * 2 >= window.innerWidth || x <= 0) v.current.x *= -1;
            if (y + radius * 2 >= window.innerHeight) v.current.y *= -1;
            else v.current.y += 1;

            setCoordinates({ x: x + v.current.x, y: y + v.current.y });
        }, 20);
    }, [x, y])

    return <div style={{
        borderRadius: "50%",
        width: radius * 2,
        height: radius * 2,
        position: "fixed",
        top: y,
        left: x,
        backgroundColor: color,
    }}
        onMouseDown={onClick}></div>
}