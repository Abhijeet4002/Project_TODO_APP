import { useState, useEffect, useRef } from 'react';
import { SaveIcon, PartyIcon } from './Icons';

export default function SaveToast({ todos }) {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState('');
  const isFirstRender = useRef(true);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const incomplete = todos.filter((t) => !t.completed).length;
    const total = todos.length;

    if (total === 0) {
      setMessage('All tasks cleared');
    } else if (incomplete === 0) {
      setMessage(<><PartyIcon size={16} /> All tasks complete! Saved.</>);
    } else {
      setMessage(
        <><SaveIcon size={16} /> Saved — {incomplete} incomplete task{incomplete !== 1 ? 's' : ''} remaining</>,
      );
    }

    setVisible(true);

    if (timerRef.current) clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setVisible(false);
    }, 2500);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [todos]);

  if (!visible) return null;

  return (
    <div className={`save-toast${visible ? ' save-toast--show' : ''}`}>
      {message}
    </div>
  );
}
