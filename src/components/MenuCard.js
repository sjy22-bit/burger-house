'use client';

import { useState } from 'react';

export default function MenuCard({
  emoji = '🍔',
  name,
  price,
  desc,
  isNew = false,
  soldOut = false,
}) {
  const [count, setCount] = useState(0);

  function handleOrder() {
    alert(`${name} 주문이 접수되었습니다!`);
  }

  function handleLike() {
    setCount(count + 1);
  }

  return (
    <div className={soldOut ? 'card soldout' : 'card'}>
      <h3>
        {emoji} {name}
        {isNew && <span className="badge">NEW</span>}
      </h3>
      {soldOut ? (
        <p className="soldout-label">품절</p>
      ) : (
        <p className="price">{price.toLocaleString()}원</p>
      )}
      <p className="desc">{desc}</p>
      <div className="card-actions">
        <button className="order-btn" onClick={handleOrder} disabled={soldOut}>
          {soldOut ? '품절' : '주문하기'}
        </button>
        <button className="like-btn" onClick={handleLike}>
          {count === 0 ? '🤍' : '❤️'} {count}
        </button>
      </div>
    </div>
  );
}
