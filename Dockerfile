FROM registry.cn-shenzhen.aliyuncs.com/iwindplus/nginx:1.23.1
ENV LANG="C.UTF-8" \
    LC_ALL="C.UTF-8" \
    TZ="Asia/Shanghai"
RUN cp /usr/share/zoneinfo/$TZ /etc/localtime  && \
    echo $TZ >/etc/timezone
COPY dist /usr/share/nginx/html/
COPY deploy/nginx/nginx.conf /etc/nginx/nginx.conf
