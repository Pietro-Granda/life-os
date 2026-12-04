# Modelo de segurança mínimo

Versão 1 · 4 de dezembro de 2026 · Fase 0

Três perguntas: o que protegemos, contra o quê e como. Começamos com medidas simples e vamos reforçando as defesas conforme chegam os dados mais delicados.

## 1. O que protegemos

| Dado | Quão sensível |
|---|---|
| Saúde, diário, humor | Alto: é a minha vida privada |
| Movimentações, saldos, investimentos | Muito alto |
| Tokens das APIs bancárias (futuro) | Crítico: dão acesso às contas |
| Senha do app | Crítico |
| Backups | Igual aos dados que contêm |
| Código-fonte | Baixo, mas não pode conter segredos |

## 2. Contra o que nos protegemos

1. **Roubo ou perda do notebook** (ou do celular).
2. **Malware** no notebook.
3. **Acessos pela rede** (Wi-Fi público, internet).
4. **Segredos publicados por engano** no GitHub.
5. **Perda de dados** (falha, erro, exclusão).
6. **Bibliotecas comprometidas** (dependências).

Não nos protegemos de ataques em nível de Estado: é um projeto pessoal e esse risco é aceito.

## 3. Medidas e quando chegam

| Medida | Protege contra | Fase |
|---|---|---|
| Disco criptografado (BitLocker / criptografia do dispositivo), senha do Windows e bloqueio automático | Roubo do notebook | Antes da Fase 1 |
| Autenticação em dois fatores (2FA) no GitHub, e-mail e Tailscale | Invasão de contas | Antes da Fase 1 |
| Repositório GitHub privado, `.env` fora do Git, nenhum segredo no código | Segredos publicados | Fase 1 |
| O servidor escuta só em `localhost` até o Tailscale estar configurado | Acessos pela rede | Fase 1 |
| Validação de todo dado de entrada (Zod); consultas via Prisma | Dados maliciosos, SQL injection | A partir da Fase 1 |
| Backup automático + teste de restauração (regra 3-2-1) | Perda de dados | Fase 1, depois Fase 9 |
| Login com senha protegida por hash (argon2) | Acessos não autorizados | Fase 2 |
| Tailscale, nenhuma porta aberta no roteador, HTTPS | Acessos pela rede | Fase 4 |
| Criptografia dos campos sensíveis e dos backups | Roubo dos dados ou do arquivo | Fase 9 |
| APIs bancárias somente leitura, tokens criptografados, renovação do consentimento | Abuso das contas | Fase 10 |
| Atualização das dependências (`npm audit`, Dependabot) | Bibliotecas comprometidas | Sempre |
| Logs sem dados sensíveis | Vazamento de dados nos logs | Sempre |

## 4. Regras de ouro

1. **Nenhum segredo no Git.** Se um segredo for parar no Git, ele é considerado comprometido e trocado na hora: apagá-lo depois não basta, ele fica no histórico.
2. **Nenhum dado bancário real antes da Fase 9.** Até lá, usam-se dados fictícios.
3. **Somente leitura** nas APIs bancárias: nunca permissões de pagamento.
4. **Nenhuma porta aberta no roteador.** O acesso remoto passa só pelo Tailscale.
5. **Um backup não testado não é um backup.**

## 5. Riscos aceitos

- O notebook nem sempre está ligado: o celular só vê os dados quando ele está ligado e conectado.
- Um único usuário e nenhuma auditoria de segurança profissional.

## 6. Checklist para fazer agora

- [ ] O disco está criptografado (Windows 11 Home: Configurações, Privacidade e segurança, Criptografia do dispositivo; Pro: Gerenciar BitLocker).
- [ ] A chave de recuperação está salva fora do notebook.
- [ ] O login do Windows tem senha ou PIN e a tela bloqueia automaticamente.
- [ ] A 2FA está ativada no GitHub.
- [ ] O Windows e o Microsoft Defender estão atualizados e ativos.
