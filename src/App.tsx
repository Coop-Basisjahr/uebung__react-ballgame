import { useState } from 'react';
import Ball from './components/Ball';

type BallType = {
    id: string;
    radius: number;
    color: string;
}

export default function App() {
    // Array of colors to randomly choose from
    const colors: string[] = ["green", "red", "blue", "purple", "orange", "black"];

    // Initial balls state array with 1 ball
    const [balls, setBalls] = useState<BallType[]>([{
        id: Math.random().toString(16),
        radius: Math.floor(Math.random() * 20 + 40),
        color: colors[Math.floor(Math.random() * colors.length)]
    }]);

    return (<>
        {balls.map((ball) => <Ball
            key={ball.id}
            radius={ball.radius}
            color={ball.color}
            onClick={() => {/* TODO: Dieser Ball mittels `setBalls()` aus dem `balls` Array entfernen */ }}
        />)}

        <button onClick={() => {/* TODO: Neuen Ball mittels `setBalls()` hinzufügen */ }}>New Ball</button>
    </>)
}
