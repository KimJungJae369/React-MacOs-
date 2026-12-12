// import React from 'react'
// type ModalType = {
//   title : string,
//   brand : string,
//   price : number,
//   children : React.ReactNode,
//   onBuy : () => void
// }

// export default function Modal({title, brand, price, children, onBuy} : ModalType) {
//   const handlerClick = (e : React.MouseEvent<HTMLButtonElement>) => {
//     const target = e.currentTarget as HTMLElement;
//     console.log(target.innerText);
//     onBuy();
//   }  
//   return (
//     <div>
//       <h3>{title}</h3>
//       <p>브랜드 : {brand}</p>
//       <h1>{price.toLocaleString()}원</h1>
//       <br />
//       <h2>추가 상품 정보</h2>
//       {children} 
//       <p>추가 정보 : {React.Children.count(children)}</p>
//       <button onClick={handlerClick}>구매하기</button>
//     </div>
//   )
// }

import React from 'react';

type MoadlType = {
  title : string,
  brand : string,
  price : number,
  children : React.ReactNode,
  onBuy : () => void
}

export default function Modal({title, brand, price, children, onBuy} : MoadlType) {
  const onBuys = (e : React.MouseEvent<HTMLButtonElement>) => {
    const target = e.currentTarget as HTMLButtonElement;
    console.log(target.innerText);
    onBuy();
  }
  return (
    <div>
      <h3>{title}</h3>
      <p>브랜드 : {brand}</p>
      <h1>{price.toLocaleString()}원</h1>
      <br />
      <p>추가 상품</p>
      {children}
      <p>추가 정보 : {React.Children.count(children)}</p>
      <button onClick={onBuys}>click</button>
    </div>
  )
}
