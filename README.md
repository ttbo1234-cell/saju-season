# 내 인생의 계절을 읽다 · 맞춤 사주 상담 (정식 웹서비스 PWA 패키지)

피클(Pickle) 앱 밖 일반 웹에 그대로 올릴 수 있는 정적 사이트 한 벌입니다.
서버·데이터베이스·빌드 과정이 필요 없습니다.

## 들어 있는 파일

| 파일 | 설명 |
| --- | --- |
| `index.html` | 서비스 본체 (입력·무료 맛보기·유료 잠금 해제·리포트 저장/복사·카카오페이 송금 링크) |
| `manifest.json` | PWA 앱 정보 (이름 `내 인생의 계절을 읽다`, 짧은 이름 `인생의 계절`, 테마 `#5B705D`, 배경 `#FAF7F0`, `standalone`) |
| `sw.js` | 오프라인 열람용 서비스 워커 (정적 파일만 캐시) |
| `og-preview.png` | 카카오톡·SNS 미리보기 이미지 (1200×630) |
| `icon-192.png` / `icon-512.png` | PWA 앱 아이콘 |
| `apple-touch-icon.png` | 아이폰 홈 화면 아이콘 (180×180) |

## 현재 배포 주소 (GitHub Pages)

- 라이브: https://ttbo1234-cell.github.io/saju-season/
- 저장소: https://github.com/ttbo1234-cell/saju-season (`main` 브랜치 루트)
- `og:image`·`twitter:image` = `https://ttbo1234-cell.github.io/saju-season/og-preview.png`, `og:url` = `https://ttbo1234-cell.github.io/saju-season/` 로 절대 주소 설정 완료.

## 다른 곳에 배포하는 방법 (무료, 계정 로그인 필요)

1. **Netlify Drop** — https://app.netlify.com/drop 에 이 폴더(또는 `saju-counsel-web.zip`)를 끌어다 놓으면 바로 `https://….netlify.app` 주소가 생깁니다. (주소가 바뀌면 `og:image`·`og:url` 도 새 주소로 바꿔 주세요.)
2. **Cloudflare Pages** — Pages → Upload assets 로 이 폴더를 올리면 바로 배포됩니다.
3. **GitHub Pages** — 저장소에 이 폴더를 올리고 Settings → Pages → Branch 로 지정하면 `https://아이디.github.io/저장소명/` 에서 열립니다. (모든 경로가 상대 경로라 하위 주소에서도 그대로 동작합니다.)

## 배포 후 꼭 할 일

1. 카카오톡에 링크를 보내 미리보기(제목·설명·이미지)가 나오는지 확인합니다.
2. 정식 결제(PG) 심사를 받기 전에 `index.html` 하단 푸터의 "추후 표기" 사업자 정보를 실제 정보로 채우고, 이용약관·개인정보 처리방침 링크를 연결합니다.

## 개인정보

이름·생년월일시·질문 등 입력값은 서버로 전송·저장되지 않습니다. 계산은 방문자의 브라우저에서만 이뤄지며, 입력값은 편의를 위해 그 브라우저의 저장소에만 남습니다. 서비스 워커도 정적 파일만 캐시합니다.
