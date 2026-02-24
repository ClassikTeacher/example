FROM node:20-alpine as build-stage

WORKDIR /app

RUN npm add -g pnpm@9.9.0
COPY package.json pnpm-lock.yaml ./
RUN pnpm i --frozen-lockfile --prod=false
COPY . .

FROM build-stage as prod

RUN pnpm pg:generate:prisma
RUN pnpm lint

RUN pnpm build

CMD pnpm pg:deploy:prisma && pnpm start:prod