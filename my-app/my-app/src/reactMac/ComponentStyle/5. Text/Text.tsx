// import ProductCard from './ProductCard'

// export default function Text() {
//   return (
//     <div>
//         <ProductCard
//           title='MacBook 14'
//           isSoldOut = {false}
//         />

//         <ProductCard 
//           title='Apple Pro'
//           isSoldOut = {false}
//         />
//     </div>
//   )
// }


import ProductCard from './ProductCard'

export default function Text() {
  return (
    <div>
      <ProductCard
        title = 'MacBook 14'
        isSoldOut = {true}
      />

      <ProductCard 
        title = 'Apple Pro'
        isSoldOut = {false}
      />
    </div>
  )
}


/*
  classNames란?
  - 조건에 따라 CSS 클래스를 쉽게 적용하도록 도와주는 라이브러리
  - 조건에 따라 CSS 클래스를 선택해 주는 도구
  - 스타일에 on/off 같은 스위치의 같은 것


  available : 판매 가능 상태를 나타내는 CSS 클래스
  soldOut : 품절 상태를 나타내는 CSS 클래스

  classNames 라이브러리를 사용하면 조건에 따라 CSS 클래스를 동적으로 적용할 수 있다.
  예를 들어, isSoldOut이 true이면 soldOut 클래스를 적용하고, false이면 available 클래스를 적용한다.
*/