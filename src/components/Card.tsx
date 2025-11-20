import { CSSProperties } from 'react';

interface CardProps {
  imageUrl: string;
}

const Card = ({ imageUrl }: CardProps) => {
  const style = {
    '--img': `url(${imageUrl})`
  } as CSSProperties;

  return (
    <div className="card" style={style}>
      <div className="card__face card__face--front"></div>
      <div className="card__face card__face--back"></div>
    </div>
  );
};

export default Card;
