// import React from 'react'
// type CommentCardType = {
//   title : string,
//   price : number,
//   brand : string
//   onBuy : () => void
//   onCardClick : () => void
//   children : React.ReactNode
// }

// export default function CommentCard({title, price, brand, onBuy, onCardClick, children} : CommentCardType) {
//   const handlerCapture = () => {
//     console.log('캡처링');
//   }

//   const handlerClickBuy = (e : React.MouseEvent<HTMLButtonElement>) => {
//     e.stopPropagation();
//     onBuy();
//   }

//   const linkButton = (e : React.MouseEvent<HTMLAnchorElement>) => {
//     e.preventDefault();
//     const target = e.currentTarget as HTMLAnchorElement;
//     console.log(target.innerText);
//   }
//   return (
//     <div
//       onClick={onCardClick}
//       onClickCapture={handlerCapture}
//     >
//       <h3>{title}</h3>
//       <p>브랜드 : {brand}</p>
//       <h1>가격 : {price.toLocaleString()}원</h1>
//       <br />
//       <h2>추가 정보</h2>
//       {children}
//       <p>추가 정보 개수 : {React.Children.count(children)}</p>
//       <a href="https://www.naver.com" onClick={linkButton}>상세 페이지 이동</a>
//       <br />
//       <button onClick={handlerClickBuy}>구매하기</button>
//     </div>
//   )
// }

import React from 'react';

type CommentCardType = {
  title : string,
  price :  number,
  brand : string,
  onBuy : () => void,
  onCardClick : () => void,
  children : React.ReactNode
}

export default function CommentCard({title, price, brand, onBuy, onCardClick, children} : CommentCardType) {
  const handlerCapture = () => {
    console.log('캡처링');
  }

  const handlerClickBuy = (e : React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onBuy();
  }

  const linkButton = (e : React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = e.currentTarget as HTMLAnchorElement;
    console.log(target.innerText);
  }
  return (
    <div
      onClickCapture={handlerCapture}
      onClick={onCardClick}
    >
      <h3>{title}</h3>
      <p>브랜드 : {brand}</p>
      <h1>가격 : {price.toLocaleString()}원</h1>
      <br />
      <p>추rk 정보 : {React.Children.count(children)}</p>
      <ul>{children}</ul>
      <a href="https://www.naver.com" onClick={linkButton}>상세정보</a>
      <br />
      <button onClick={handlerClickBuy}>click</button>
    </div>
    
  )
}
