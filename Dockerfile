# syntax=docker/dockerfile:1
# Study Buddy — static, offline-first study hub served by nginx.
# Build:  docker build -t study-buddy .
# Run:    docker run -d -p 8003:80 --name study-buddy study-buddy
FROM nginx:1.27-alpine

LABEL org.opencontainers.image.title="Study Buddy" \
      org.opencontainers.image.description="Subject-agnostic practice-test, flashcard, and PBQ study hub." \
      org.opencontainers.image.source="https://github.com/Masieono/study-buddy"

# Replace the default site with the repo's static content.
RUN rm -rf /usr/share/nginx/html/*
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html /usr/share/nginx/html/index.html
COPY engine/ /usr/share/nginx/html/engine/
COPY packs/ /usr/share/nginx/html/packs/

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
