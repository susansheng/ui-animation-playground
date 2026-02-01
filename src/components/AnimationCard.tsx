import type { ReactNode } from 'react';

interface AnimationCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function AnimationCard({ title, description, children }: AnimationCardProps) {
  return (
    <div className="animation-card">
      <div className="card-header">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <div className="card-preview">
        {children}
      </div>
    </div>
  );
}
