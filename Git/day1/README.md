# Git으로 변경 이력 관리하기

Git은 로컬에서 파일의 변경 이력을 보관한다. GitHub는 저장소를 공유하고 리뷰를 주고받는 서비스다. 네트워크가 없어도 커밋을 만들 수 있고 연결을 복구하면 원격에 전달할 수 있다.

저장소에는 파일과 커밋 이력이 들어간다. 커밋은 스테이징한 파일의 상태를 기록하고, 브랜치는 특정 커밋을 가리킨다. 이력서를 바꾸다가 실패하면 이전 커밋과 비교해 원인을 좁힐 수 있다.

## 첫 커밋을 올리는 순서

빈 폴더에서 다음 명령을 실행한다. origin은 미리 만든 빈 저장소의 주소로 지정한다.

```sh
git init -b main
git config user.name "Student"
git config user.email "student@example.org"
echo '# Web practice' > README.md
git status
git add README.md
git diff --cached
git commit -m "프로젝트 소개 추가"
git remote add origin "$REPO_URL"
git push -u origin main
git pull --ff-only
```

config는 작성자 정보를 설정하고 init은 이력을 저장할 공간을 만든다. status로 수정 목록을 보고 add로 다음 커밋에 포함할 파일을 고른다. commit으로 기록한 뒤 push로 보낸다. pull은 원격 변경을 가져와 통합한다. --ff-only는 이력이 갈라지면 멈추므로 먼저 차이를 확인할 수 있다.

## 브랜치와 병합

git branch로 목록을 확인하고 git switch -c feature/nav로 작업을 시작한다. Git Flow에서 main은 출시본, develop은 통합본, feature는 기능 개발, release는 출시 준비, hotfix는 긴급 수정에 쓴다.

기준 브랜치에 새 커밋이 없으면 fast-forward로 포인터만 옮긴다. 양쪽이 달라졌다면 공통 조상과 두 끝의 세 상태를 비교하는 3-way merge를 쓴다. 같은 부분이 다르게 바뀌면 충돌이 생길 수 있다.
