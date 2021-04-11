FROM ghcr.io/unlog-app/docker-deno:v1.8.3

EXPOSE 2021

USER nonroot

WORKDIR /app

COPY ./deps.ts .
RUN ["deno", "cache", "deps.ts"]

COPY . .
RUN ["deno", "cache", "mod.ts"]

CMD ["run", "--allow-read", "--allow-env", "--allow-net", "mod.ts"]
