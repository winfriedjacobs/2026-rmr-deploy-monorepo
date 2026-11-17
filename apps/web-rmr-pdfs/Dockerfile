# Stage 1: Base image
FROM oven/bun:1.4 AS base
WORKDIR /app

# Stage 2: Install dependencies
FROM base AS install
RUN mkdir -p /temp/dev
COPY package.json bun.lock /temp/dev/
# COPY apps/web/package.json /temp/dev/apps/web/
COPY apps/web-rmr-pdfs/package.json /temp/dev/apps/web-rmr-pdfs/
COPY apps/worker/package.json /temp/dev/apps/worker/
COPY packages/shared/package.json /temp/dev/packages/shared/

RUN cd /temp/dev && bun install --frozen-lockfile

RUN mkdir -p /temp/prod
COPY package.json bun.lock /temp/prod/
# COPY apps/web/package.json /temp/prod/apps/web/
COPY apps/web-rmr-pdfs/package.json /temp/prod/apps/web-rmr-pdfs/
COPY apps/worker/package.json /temp/prod/apps/worker/
COPY packages/shared/package.json /temp/prod/packages/shared/

RUN cd /temp/prod && bun install --frozen-lockfile --production

# Stage 3: Build the application
FROM base AS build
COPY --from=install /temp/dev/node_modules node_modules
COPY . .

# Set environment variables for build
ENV NODE_ENV=production

# Build the project using turbo
RUN bun x turbo build --filter=@apps/web-rmr-pdfs

# Stage 4: Production image
FROM base AS release
COPY --from=install --chown=bun:bun /temp/prod/node_modules node_modules
COPY --from=build --chown=bun:bun /app/apps/web-rmr-pdfs/.output /app/apps/web-rmr-pdfs/.output
COPY --from=build --chown=bun:bun /app/apps/web-rmr-pdfs/package.json /app/apps/web-rmr-pdfs/package.json
COPY --from=build --chown=bun:bun /app/apps/web-rmr-pdfs/assets /app/apps/web-rmr-pdfs/assets

WORKDIR /app/apps/web-rmr-pdfs

USER bun
EXPOSE 3000
ENTRYPOINT [ "bun", "run", "start" ]
