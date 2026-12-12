import React from 'react'
import './font.css'

export default function FontApply() {
  return (
    <div className='nanum-pen-script-regular'>FontApply</div>
  )
}

/*
    Font Apply(폰트 적용)
    = 리액트 애플리케이션에서 CSS를 활용해 레이아웃과 색상 등을 설정하는 것도 중요하지만 디자인된 폰트를 사용하는 것 또한 시각적인 완성도를 높이는 중요한 요소
    
    <웹폰트>
    - 웹 서버를 통해 다운로드되어 웹 브라우저에 표시되는 폰트를 의미
    - 사용자의 컴퓨터나 모바일 기기에 해당 폰트가 설치되어 있지 않더라도 인터넷에 연결되어 있으면 폰트를 불러와 적용할 수 있다

    <폰트 적용 방법>
    1. 사이트 접속 : htts://fonts.google.com
    2. 원하는 폰트 찾기 
    3. 하단에 원하는 폰트를 선택해 '상세 페이지'로 이동
    4. 'Get font' 버튼을 클릭
    5. 'Get embed code' 버튼 클릭
    6. 'Wed'을 선택하면 '<link> 태그'를 사용하는 방법과 '@import 문법'을 사용하는 방법을 함께 제공, 두 방식 모두 웹 폰트를 프로젝트에 로드하는 결과는 똑같다

    <'<link>'태그>
    7. 'Embed code in the <head> of your html' 부분의 코드를 그래도 복사, 리액트 애플리케이션의 'index.html' 파일에 <head>태그 안에 추가
    8. 'Naunm pen Script : CSS class' 부분 코드를 그대로 복사, 'src/index.css' 파일에 붙여 넣기, 클래스 이름은 바꿔도 상관없다 
    9. 'main.tsx' 파일에서 'index.css' 파일을 불러온다
    10. 루트(출력 = 부모) 컴포넌트의 JSX 요소에서 className 속성에 'nanum-pen-script-regular' 클래스를 지정
    11. 렌더링 확인

    <'@import'>
    12. '@import' 체크 'Embed code in the <head> of your html' 부분에서 '<style>' 태그를 제외한 코드를 복사, 복사한 코드를 'index.css'파일에 붙여 넣기
    13. 코드를 저장하고 렌더링 확인
*/
