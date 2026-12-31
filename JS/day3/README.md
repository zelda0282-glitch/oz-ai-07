# DOM과 이벤트

브라우저는 HTML을 노드 트리인 DOM으로 만든다. document.querySelector('output')은 조건에 맞는 첫 요소를 찾고 textContent로 표시값을 바꾼다.

이벤트는 클릭이나 키 입력처럼 브라우저가 알려주는 변화다. addEventListener는 이벤트가 발생할 때 실행할 함수를 등록한다. 버튼마다 함수를 복사하는 대신 부모가 click을 받아 e.target으로 버튼을 구분했다. 새 버튼에도 같은 처리가 적용된다.

마우스 위치는 pointermove 이벤트의 clientX와 clientY로 확인할 수 있다. 예를 들어 `keys.addEventListener("pointermove", e => console.log(e.clientX))`는 화면 왼쪽에서 포인터까지의 거리를 출력한다. 여기서 화살표 함수는 이벤트를 받아 로그를 남기며 바깥의 this를 그대로 쓴다.
