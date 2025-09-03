# Multi-stage build para aplicação Next.js com nginx
FROM node:22.17-alpine AS base

# Instalar dependências apenas quando necessário
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Instalar dependências baseado no gerenciador de pacotes preferido
COPY package*.json ./
RUN npm ci

# Rebuild source code apenas quando necessário
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Aceitar argumentos de build
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL

# Next.js coleta dados anônimos de telemetria sobre o uso geral.
# Saiba mais aqui: https://nextjs.org/telemetry
# Descomente a linha abaixo para desabilitar a telemetria durante o build.
# ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# Imagem de produção, copiar todos os arquivos e executar next
FROM nginx:alpine AS runner
WORKDIR /app

# Criar usuário não-root
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copiar arquivos de build
COPY --from=builder /app/out ./html
COPY --from=builder /app/public ./html

# Copiar configuração customizada do nginx
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80

ENV PORT=80

CMD ["nginx", "-g", "daemon off;"]
