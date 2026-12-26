FROM busybox:1.37-musl AS busybox

FROM scratch
COPY --from=busybox /bin/busybox /busybox
COPY httpd.conf /httpd.conf
COPY .output/public /www
USER 65534:65534
EXPOSE 3000
ENTRYPOINT ["/busybox", "httpd", "-f", "-p", "3000", "-h", "/www", "-c", "/httpd.conf"]
