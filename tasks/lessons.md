# FortuneCook AI - Lessons Learned

## 2026-03-15 Phase 1 구현
- dotenv require는 server.js 최상단에 배치 (다른 모듈보다 먼저)
- railway.toml은 반드시 프로젝트 루트에 위치
- PORT는 process.env.PORT || 3000 패턴 사용
- .env 파일은 .gitignore에 항상 포함
- Groq API: groq-sdk npm 패키지 사용, model: llama-4-scout-17b-16e-instruct
- JSON 응답 파싱: Groq 응답에서 JSON 추출 시 정규식으로 ```json 코드블록 처리 필요
- 타로 카드 이미지: onerror 폴백으로 Canvas placeholder 생성
