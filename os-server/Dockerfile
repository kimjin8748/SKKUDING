# 1. 베이스 이미지 설정 (경량화된 리눅스인 alpine 버전 사용 권장)
FROM node:20-alpine

# 2. 컨테이너 내부의 작업 디렉토리 설정
WORKDIR /usr/src/app

# 3. 패키지 의존성 파일만 먼저 복사 (Docker Layer Caching 활용)
COPY package*.json ./

# 4. 패키지 설치
# (실무/운영 환경에서는 의존성 버전이 고정되는 npm ci 사용을 권장합니다)
RUN npm install

# 5. 애플리케이션 소스 코드 복사
COPY . .

# 6. 애플리케이션이 외부와 통신할 포트 명시 (server.js의 포트와 맞추세요)
EXPOSE 8080

# 7. 컨테이너 실행 시 구동될 명령어
CMD ["node", "server.js"]