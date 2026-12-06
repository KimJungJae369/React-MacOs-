// 1. img 태그로 렌더링하기
// import image from '../../assets/images/ahmetyuksek-winding-dirt-road-10430189_1920.jpg'
// export default function SrcImages() {
//   return (
//     <>
//         <img src={image} alt="image" />
//     </>
//   )
// }

// import image from '../../assets/images/ahmetyuksek-winding-dirt-road-10430189_1920.jpg'
// export default function SrcImages() {
//   return (
//     <>
//         <img src={image} alt="image" />
//     </>
//   )
// }



// 2. CSS 속성으로 렌더링하기
// import image from '../../assets/images/ahmetyuksek-winding-dirt-road-10430189_1920.jpg'
// import './index.css'
// export default function SrcImages() {
//   return (
//     <div
//         // style={{
//         //     width : 640,
//         //     height : 320,
//         //     background : `url(${image})`
//         // }}
//         className='bg'
//     ></div>
//   )
// }

import image from '../../assets/images/ahmetyuksek-winding-dirt-road-10430189_1920.jpg'
import './index.css'
export default function SrcImages(){
    return(
        <div
            style={{
                
                width : 640,
                height : 320,
                background : `url(${image})`
            }}
            className='bg'
        ></div>
    )
    
}

/*
    src 폴더에서 이미지 렌더링하기
        번들링 : 여러 파일(이미지, CSS, JS 등)을 하나의 최적화된 결과물 파일로 묶는 과정
        트랜스파일러 : 최신 문법의 코드를 웹 브라우저가 이해할 수 있는 형태로 변환하는 과정

    - src 폴더에 추가한 이미지는 단순한 정적 리소스가 아니라 프로젝트에 통합되어 관련된다
    - 그래서 이미지 리소스 public 폴더에 있을 때와 렌더링 방식이 조금 다르다

    1. img 태그로 렌더링하기
    - 이미지를 'import' 문으로 먼저 불러온 뒤 해당 변수를 src 속성에 할당
        ex)
            import image from '../../assets/images/ahmetyuksek-winding-dirt-road-10430189_1920.jpg'
            - 이미지 파일으 모듈처럼 불러와 'image' 변수에 할당

            export default function SrcImages() {
                return (
                    <>
                        <img src={image} alt="image" />
                        - image 변수를 중괄호 안에 넣어 src 속성 값으로 지정
                    </>
                )
            }

    2. CSS 속성으로 렌더링하기
    - src 폴더에 저장된 이미지 파일을 CSS의 background 속성으로 사용할 때는 스타일을 어디에서 적용하느냐(인라인 또는 외부 CSS)에 따라 방식이 다르다
    - JSX 코드 안에서 style 속성을 사용해 인라인 스타일을 적용할 경우 이미지 파일을 import 문으로 불러와야 한다
    - 그래야 빌드 도구가 파일을 인식하고 처리할 수 있다
    - 그리고 JSX의 style 속성은 자바스크립트 객체이므로 '${}'로 문자열을 삽입
        글로벌 스타일 : 모든 컴포넌트에 공통으로 적용되는 CSS스타일
        ex)
            import image from '../../assets/images/ahmetyuksek-winding-dirt-road-10430189_1920.jpg'
            export default function SrcImages() {
                return (
                    <div
                        style={{
                            width : 640,
                            height : 320,
                            background : `url(${image})`
                        }}
                    ></div>
                )
            }
*/
