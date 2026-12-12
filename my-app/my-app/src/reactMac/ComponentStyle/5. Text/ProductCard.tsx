// import classNames from "classnames"
// import styles from './ProductCard.module.css'

// type ProductCardType = {
//     title : string,
//     isSoldOut : boolean
// }

// export default function ProductCard({title, isSoldOut} : ProductCardType) {
//     const statusClass = classNames({
//         [styles.available] : !isSoldOut,
//         [styles.soldOut] : isSoldOut
//     });
//   return (
//     <div>
//         <h2>{title}</h2>
//         <p className={statusClass}>
//             {isSoldOut ? '품절' : '판매 중'}
//         </p>
//     </div>
//   )
// }


import classNames from "classnames"
import styles from './ProductCard.module.css'
import React from 'react'

type ProductCardType = {
    title : string,
    isSoldOut : boolean
}

export default function ProductCard({title, isSoldOut} : ProductCardType) {
    const stateusClass = classNames({
        [styles.available] : !isSoldOut,
        [styles.soldOut] : isSoldOut
    });
  return (
    <div>
        <h2>{title}</h2>
            <p className={stateusClass}>
                {isSoldOut ? '품절' : '판매 중'}
            </p>
    </div>
  )
}

