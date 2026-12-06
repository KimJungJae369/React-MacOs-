import React from 'react'
import { useState } from 'react'

type ProductitemType = {
  title : string,
  brand : string,
  price : number,
  onBuy : () => void,
  onCardClick : () => void,
  children : React.ReactNode
}

export default function Productitem({title, brand, price, onBuy, onCardClick, children} : ProductitemType) {
  const [count, setCount] = useState(0);
  const handlerLike = () => {
    setCount(prev => prev + 1);
  }

  const [cart, setCart] = useState(0);
  const handlerCart = () => {
    setCart(prev => prev + 1);
  }

  const CapTrue = () => {
    console.log('캡처링');
  }

  const hanldeBuy = (e : React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onBuy();
  }

  const linkClick = (e : React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
  }

  const cardClick = (e : React.MouseEvent<HTMLDivElement>) => {
    const target = e.currentTarget as HTMLElement;
    // console.log(target.innerText);
    onCardClick();
  }
  return (
    <div
      onClickCapture={CapTrue}
      onClick={cardClick}
    >
      <h3>{title}</h3>
      {brand}
      <h1>{price.toLocaleString()}원</h1>
      <p>추가 상품 정보</p>
      {children}
      <p>추가 상품 수 : {React.Children.count(children)}</p>
      <a href="https://www.naver.com" onClick={linkClick}>상세 페이지 이동</a>
      <p>좋아요 : {count}개</p>
      <p>장바구니 : {cart}개</p>
      <button onClick={handlerLike}>좋아요</button>
      <button onClick={handlerCart}>장바구니</button>
      <br />
      <button onClick={hanldeBuy}>구매하기</button>
    </div>
  )
}
