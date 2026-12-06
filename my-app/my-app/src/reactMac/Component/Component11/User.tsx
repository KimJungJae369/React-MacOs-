import React from 'react'

type UserType = {
  title : string,
  brand : string,
  price : number
  children : React.ReactNode
}

export default function User({title, brand, price, children} : UserType) {
  return (
    <div>
        <h2>{title}</h2>
        <p>브랜드 : {brand}</p>
        <h1>가격 : {price.toLocaleString()}원</h1>
        <p>추가 정보 개수: {React.Children.count(children)}</p>
        {children}
    </div>
  )
}
