import ProductCard from './ProductCard'

export default function Text() {
  return (
    <div>
        <ProductCard
          title='MacBook 14'
          isSoldOut = {false}
        />

        <ProductCard 
          title='Apple Pro'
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
*/