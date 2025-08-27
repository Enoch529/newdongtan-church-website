# 1) HTTP 처리 (정적 파일 서빙)
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name newdongtan.com www.newdongtan.com newdongtan.org www.newdongtan.org 159.65.132.69;

    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}

# 2) HTTPS 처리 (SSL + 보안 헤더 + 정적 파일)
server {
    listen 443 ssl http2 default_server;
    listen [::]:443 ssl http2 default_server;
    server_name newdongtan.com www.newdongtan.com newdongtan.org www.newdongtan.org 159.65.132.69;

    root /var/www/html;
    index index.html;

    ssl_certificate     /etc/letsencrypt/live/newdongtan.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/newdongtan.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers off;

    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains" always;
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Referrer-Policy "strict-origin-when-cross-origin";
    add_header Content-Security-Policy
      "default-src 'self' https: data: 'unsafe-inline' 'unsafe-eval'; img-src 'self' https: data:; font-src 'self' https: data:;"
      always;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
