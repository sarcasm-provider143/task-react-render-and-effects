import { subscribe, unsubscribe } from './resources/API';
import { useEffect, useState } from 'react';

export function Effects(props: { sourceId: string }) {
    const [message, setMessage] = useState<number>(-1);

    useEffect(() => {
        setMessage(-1);

        const handleMessage = (newMessage: number) => {
            setMessage(newMessage);
        };

        subscribe(props.sourceId, handleMessage);

        return () => {
            unsubscribe(props.sourceId, handleMessage);
        };
    }, [props.sourceId]);

    return (
        <div>
            {props.sourceId}: {message}
        </div>
    );
}
