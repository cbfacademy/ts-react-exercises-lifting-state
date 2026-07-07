import type { ReactNode } from 'react';

// Session 8 reference: the Card extended with a selected look and a click
// handler, as earlier sessions build up.

interface CardProps {
    title: string;
    subtitle?: string;
    children: ReactNode;
    selected?: boolean;
    onClick?: () => void;
}

function Card({
    title,
    subtitle,
    children,
    selected = false,
    onClick,
}: CardProps) {
    return (
        <div className={selected ? 'card selected' : 'card'} onClick={onClick}>
            <h2>{title}</h2>
            {subtitle ? <p>{subtitle}</p> : null}
            {children}
        </div>
    );
}

export default Card;
