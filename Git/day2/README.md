# 화면 수정부터 Pull Request까지

작은 웹 과제에는 main과 짧은 기능 브랜치를 쓰는 GitHub Flow가 적합하다. 예를 들어 계산기 입력과 디자인을 서로 다른 브랜치로 나누면 리뷰할 범위가 작아진다.

1. git switch main과 git pull --ff-only로 기준을 맞춘다.
2. git switch -c feature/decimal로 분리하고 소수점 입력을 수정한다.
3. git diff로 수정 범위를 확인하고 git add JS/day3/calculator.js로 선택한다.
4. git commit -m "소수점 중복 입력 처리" 후 git push -u origin feature/decimal로 보낸다.
5. GitHub에서 main을 대상으로 PR을 열고 변경 이유와 검증 방법을 적는다. 리뷰 후 병합하고 로컬 main을 동기화한다.

## 충돌 해결 예시

두 사람이 같은 Enter 버튼을 각각 접근성 개선과 계산 처리 목적으로 바꾸면 git fetch origin과 git merge origin/main으로 먼저 충돌을 확인한다. git status에서 파일을 찾고 충돌 표시를 지운 뒤 접근성 이름과 계산 이벤트를 함께 남긴다. 클릭과 키보드로 같은 결과가 나오는지 확인하고 git add, git commit, git push 순서로 반영한다. 병합 전으로 돌아가야 한다면 진행 중인 병합에 git merge --abort를 쓴다.

공유한 커밋은 git revert로 변경을 되돌리는 커밋을 추가한다. 이력을 유지하면 동료가 기존 커밋을 기준으로 작업해도 추적하기 쉽다.
