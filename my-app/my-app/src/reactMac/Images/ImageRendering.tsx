import React from 'react'
import image from '../../assets/images/ahmetyuksek-winding-dirt-road-10430189_1920.jpg'

export default function ImageRendering() {
  return (
    <div style={{
      width: 640,
      height: 360,
      backgroundImage: `url(${image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}>
    </div>
  )
}

/*
  이미지 렌더링
  = 이미지를 활용하고 디자인된 폰트를 적용하면 애플리케이션의 전체 분위기와 완성도에 큰 영향을 줄 수 있다 
  = 리액트 컴포넌트에서 이미지를 렌더링하는 방식은 HTML과 약간 다르다
    Tip) 이미지나 폰트 같은 리소스 파일은 일반적으로 'assets'폴더에 저장
  = 정적 리소스는 HTML에서 사용하듯 import없이 바로 참조할 수 있다

  1. CSS 속성을 렌더링하기
  = CSS에서 'background' 또는 'bacgrkound-color' 속성을 사용해 요소에 배경 이미지를 설정할 수 있다
  = .css 파일에 클래스를 정의한 뒤 JSX에서 className으로 해당 클래스를 적용
  = 폴더에 저장한 이미지 리소스는 빌드 도구의 간섭 없이 그대로 제공되므로 경로만 정확히 지정하면 어디서든 쉽게 사용
*/
