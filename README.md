# 블로그 도구

🔗 **사이트:** https://yeonland.github.io/blog-tools/

블로그 글 한 편을 올릴 때 필요한 무료 도구 모음. 가입 없이 브라우저에서만 동작하고, 사진과 글은 서버로 전송되지 않아요.

| 단계 | 도구 | 하는 일 |
| --- | --- | --- |
| 사진 준비 | [여행 사진 정리함](https://yeonland.github.io/blog-tools/photo-organizer/) | 날짜·도시별 폴더로 나누고 베스트 컷 고르기 ([설명](photo-organizer/README.md)) |
| | [사진 편집기](https://yeonland.github.io/blog-tools/photo-editor/) | 여러 장 한 번에 자르기·보정·워터마크, 번호 파일명, ZIP 저장 |
| | [얼굴·번호판 가리기](https://yeonland.github.io/blog-tools/mosaic/) | 모자이크, 흐림, 단색, 이모지로 가리기 |
| | [사진 이어붙이기](https://yeonland.github.io/blog-tools/collage/) | 세로·가로·격자로 이어 한 장으로 저장 |
| | [썸네일 만들기](https://yeonland.github.io/blog-tools/thumbnail/) | 제목을 넣은 대표 이미지 |
| 글쓰기 | [후기 글 틀](https://yeonland.github.io/blog-tools/post-template/) | 후기 글 뼈대와 협찬 표시 문구 |
| | [기호·구분선 모음](https://yeonland.github.io/blog-tools/symbols/) | 눌러서 복사 |
| 올리기 전 | [글자 수·키워드 세기](https://yeonland.github.io/blog-tools/text-counter/) | 글자 수, 목표, 키워드 횟수, 자주 쓴 낱말 |
| | [해시태그 정리](https://yeonland.github.io/blog-tools/hashtags/) | 중복 빼기, 지역×주제 조합, 묶음 저장 |

사진 편집기, 가리기, 이어붙이기, 썸네일은 사진을 다시 그려 저장하므로 EXIF·GPS가 남지 않아요. 여행 사진 정리함은 원본을 그대로 담으므로 촬영 정보가 남아요.

## 구조

도구마다 폴더 하나(`도구이름/index.html`)이고, 새로 추가한 도구들은 `assets/common.css`와 `assets/common.js`를 함께 써요. 빌드 과정은 없어요.
