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
      <h3>{title}</h3>
      {brand}
      <h1>{price.toLocaleString()}원</h1>
      <p>추가 항목 : {React.Children.count(children)}</p>
      <ul>{children}</ul>
    </div>
  )
}
