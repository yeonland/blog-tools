# 여행 사진 정리함

🔗 **사이트:** https://yeonland.github.io/blog-tools/naver-photo-organizer/

여행 사진을 촬영 날짜와 도시별 폴더로 나눠 ZIP으로 저장하는 도구

- 날짜 › 도시, 도시 › 날짜, 날짜만, 도시만 등으로 폴더 나누기
- 사진 찍은 날이 표시된 달력에서 날짜를 눌러 그날 사진만 보기
- 고른 날짜만, 또는 선택한 사진만 따로 ZIP으로 저장
- 촬영 날짜가 없는 사진은 `날짜 없음` 폴더에 따로 모으기
- 사진 찍은 곳을 지도에 핀으로 표시 (지도를 직접 그려서 위치가 외부로 전송되지 않아요)
- 3초 안에 이어 찍은 비슷한 사진은 가장 선명한 컷만 남기고 나머지는 `_지울것` 폴더로 모으기
- 스크린샷, 카톡 사진, 100MB 넘는 영상의 장수와 용량 보기
- 도시·날짜·폴더 이름 직접 고치기, 되돌리기
- 원본 화질과 촬영 정보(EXIF·GPS)를 그대로 담아 저장
- 브라우저에서만 동작하고 사진은 서버로 전송되지 않아요

## 사용한 자료

- [exifr](https://github.com/MikeKovarik/exifr) 7.1.3 (MIT): 촬영 날짜·위치 읽기
- [southkorea-maps](https://github.com/southkorea/southkorea-maps): 국내 시군구 경계
- [Natural Earth](https://www.naturalearthdata.com/), [world-atlas](https://github.com/topojson/world-atlas): 해외 국가 경계와 도시
