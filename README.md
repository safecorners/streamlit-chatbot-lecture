# 스트림릿 챗봇 만들기 강의 자료

[스트림릿 챗봇 만들기](https://github.com/safecorners/streamlit-chatbot) 수업에 쓰는 슬라이드, 발표자 노트, 기획안과 슬라이드를 만드는 코드입니다.

예제를 실습하려면 이 저장소 대신 [streamlit-chatbot](https://github.com/safecorners/streamlit-chatbot)을 복제합니다. 이 저장소는 슬라이드의 지난 버전이 모두 들어 있어 용량이 큽니다.

## 슬라이드

| 차시 | 슬라이드 | 발표자 노트 |
|---|---|---|
| 1차시 | [파이썬 Streamlit 웹 앱 기초](<docs/slides/deck/1차시 파이썬 Streamlit 웹 앱 기초.pptx>) | [HTML](<docs/slides/deck/1차시 파이썬 Streamlit 웹 앱 기초 발표자 노트.html>) |
| 2차시 | [Gemini API 연동 챗봇 제작](<docs/slides/deck/2차시 Gemini API 연동 챗봇 제작.pptx>) | [HTML](<docs/slides/deck/2차시 Gemini API 연동 챗봇 제작 발표자 노트.html>) |
| 3차시 | [페르소나와 도구를 활용한 AI 에이전트](<docs/slides/deck/3차시 페르소나와 도구를 활용한 AI 에이전트.pptx>) | [HTML](<docs/slides/deck/3차시 페르소나와 도구를 활용한 AI 에이전트 발표자 노트.html>) |
| 전체 | [부록까지 담은 덱](docs/slides/deck/streamlit-chatbot.pptx) | [부록 HTML](<docs/slides/deck/부록 발표자 노트.html>) |

슬라이드를 열기 전에 [글꼴](docs/slides/fonts/README.md)을 설치합니다. 글꼴이 없으면 줄바꿈이 달라질 수 있습니다.

## 폴더 구조

```
streamlit-chatbot-lecture/
├── docs/
│   ├── GLOSSARY.md            # 용어집
│   └── slides/
│       ├── 강의안_기획안.md   # 슬라이드 내용 기준
│       ├── DESIGN.md          # 슬라이드 모양 기준
│       ├── deck/              # 완성된 슬라이드, 발표자 노트, 영상
│       ├── fonts/             # 슬라이드 글꼴
│       └── pptx/              # 슬라이드를 만드는 코드
├── app.py                     # 첫 Streamlit 앱 (사본)
└── examples/                  # 수업 예제 (사본)
```

## 슬라이드 고치기

`deck/`의 pptx와 HTML은 빌드가 만드는 파일이라 직접 고치지 않습니다. 화면은 `docs/slides/pptx/sections/`에서, 발표자 노트는 `docs/slides/pptx/notes.js`에서 고친 뒤 다시 만듭니다.

```
cd docs/slides/pptx
npm install
npm run build
```

Node.js와 `python-pptx`가 깔린 `python3`가 필요합니다. 발표자 노트 HTML에 슬라이드 그림을 넣으려면 LibreOffice(`soffice`)와 `pdftoppm`도 필요합니다.

## 예제 고치기

예제의 원본은 [streamlit-chatbot](https://github.com/safecorners/streamlit-chatbot)에 있습니다. 원본을 먼저 고치고, 이 저장소의 `examples/`와 슬라이드 속 코드를 같은 내용으로 맞춥니다.
