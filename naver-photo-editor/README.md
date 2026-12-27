# 블로그 사진 편집기

🔗 **사이트:** https://yeonland.github.io/blog-tools/naver-photo-editor/

블로그용 사진을 한 번에 손보는 편집기 (EXIF·GPS 자동 삭제)

- 비율 자르기, 크기, 밝기·대비·채도·색온도·선명도 보정
- 얼굴 자동 찾기로 가리기, 번호판 등은 끌어서 직접 가리기 (모자이크·흐리게·색으로 덮기)
- 여러 장을 골라 비율·보정·회전·삭제·저장을 한 번에 적용
- 워터마크, 여백 프레임
- 올린 순서대로 1, 2, 3… 번호 파일명, JPG/WEBP/PNG, 전체 ZIP 저장
- 캔버스로 다시 그려 저장하므로 EXIF·GPS·카메라 정보가 남지 않아요
- 브라우저에서만 동작하고 사진은 서버로 전송되지 않아요

## 함께 쓰는 도구

- [여행 사진 정리함](https://yeonland.github.io/blog-tools/naver-photo-organizer/): 여행 사진을 날짜·도시별 폴더로 나누고 베스트 컷을 골라 ZIP으로 저장 ([설명](../naver-photo-organizer/README.md))

## 사용한 자료

- [face-api](https://github.com/vladmandic/face-api) 1.7.15 (MIT): 얼굴 위치 찾기
