# Projeto de Demonstração Falzoni Créditos por Renato Falzoni

Este projeto é de simples demonstração, desenvolvido com tecnologia .NET 8/C# para Back end, Next 15 para Frontend e com Azure Service Bus para troca de mensagens

Após baixar ou clonar os projetos, os mesmos podem ser executados cada um individualmente na IDE de sua preferência (VS Code e/ou Visual Studio por exemplo), para isso é necessário que esteja instalado ou rodando em um container à parte o Azure Service Bus Emulator apontando para a porta 5672. Ou você pode executar diretamente o arquivo Docker Compose contido na raiz do projeto (recomendado). Caso queira apontar para um serviço real do Azure Service Bus, é necessário alterar a string de conexão no arquivo appSettings.json do projeto FalzoniNetCreditosNf (API).

Os requisitos para executar os projetos são:
- Node (à partir da versão 20+)
- SQL Server 2022
- .NET 8 SDK
- Docker (com Docker Compose) para execução dos containers

Comando para rodar o Docker Compose:

`docker compose up -d`

Para execução local do SQL Server, é recomendado alterar o arquivo appSettings.Development.json do projeto FalzoniNetCreditosNf para incluir a Connection String (lembrando que também é necessário alterar a senha no appSettings.json e criar um arquivo .env à partir do .env.example e incluir a mesma senha para execução do banco no container).

O projeto segue rigorosamente os padrões SOLID, YIELD, KISS, DRY para um código mais simples, plausível e de fácil manutenção.

O projeto Falzoni Créditos segue a seguinte estrutura:
- falzoni-creditos-web: Projeto Frontend Next, que segue a UI e a interface de funcionalidades
- falzoni-net-creditos-nf: Projeto Backend que contém os serviços e regras de negócio

Os projetos por padrão são executados nas seguintes portas (em ambiente de desenvolvimento):
- Azure Service Bus Emulator, executado na porta 5672
- SQL Server 2022: Execuado na porta 1433
- API: Executado na porta 8080
- Web: Executado na porta 80 (Padrão)
