FROM node:18.16.0-alpine AS build

ENV TZ UTC
ENV NODE_ENV deveploment

WORKDIR /app

COPY .eslintrc .eslintrc
COPY .eslintignore .eslintignore
COPY .prettierrc .prettierrc
COPY .prettierignore .prettierignore
COPY .editorconfig .editorconfig
COPY jest.config.json jest.config.json
COPY nest.config.json nest.config.json
COPY package.json package.json
COPY tsconfig.json tsconfig.json
COPY tsconfig.build.json tsconfig.build.json
COPY src src

RUN corepack enable
RUN npm install --prefer-offline --frozen-lockfile
RUN npm run fmt
RUN npm run build
RUN npm run alias
RUN npm prune --prod

FROM node:18.16.0-alpine

ENV TZ UTC
ENV NODE_ENV production

USER node

WORKDIR /app

COPY --from=build --chown=node:node /app/dist dist
COPY --from=build --chown=node:node /app/node_modules node_modules
COPY --from=build --chown=node:node /app/package.json package.json

EXPOSE 3000

HEALTHCHECK --retries=3 --timeout=5s --interval=5s CMD node dist/ping.js

CMD node dist/main.js
