import CommentCard from './CommentCard';

export default function Text() {
  const onBuy = () => {
    console.log('구매 완료');
  }

  const CardClick = () => {
    console.log('상품 카드 클릭');
  }
  return (
    <div>
      <CommentCard
        title="MacBook Pro 14"
        price={2790000}
        brand="Apple"
        onBuy = {onBuy}
        onCardClick = {CardClick}
      >
        <li><p>M4 Pro</p></li>
        <li><p>24GB RAM</p></li>
        <li><p>512GB SSD</p></li>
      </CommentCard>
    </div>
  );
}




/*
  HTMLAnchorElement
  = <a> 태그(링크)를 가리키는 정식 이름
*/
