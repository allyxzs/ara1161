<p align="center"><img src="assets/demo.gif" alt="ARA 1161 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1161 logo" width="120"></p>

# ARA 1161 — Guia de Gestantes

**Palavras da gestação em linguagem simples — sem jargão, só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1161/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1161 explica termos da gestação em linguagem simples em inglês, português e espanhol, com um exemplo acolhedor e uma nota sobre quando perguntar a um profissional, além de uma orientação simples semana a semana.

- Interface ciano de hexágonos
- Glossário em linguagem simples em EN/PT/ES com exemplos
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código

## Interface

![ARA 1161](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript no Node 22+, zero dependências)

```bash
./bin/ara1161 demo
./bin/ara1161 explain exemplo/termo.json
./bin/ara1161 grafico > assets/grafico.svg
./bin/ara1161 serve   # http://127.0.0.1:11610
make check
```

## Demo determinística

```text
ARA 1161 — Guia de Gestantes (demo, 2026-12-17)
ultrassom: Um exame indolor que usa ondas de som para fazer imagens do bebê dentro da barriga. Não envolve radiação.
Como o sonar de um barco: os ecos voltam e a máquina desenha o que 'ouve'.
Pergunte ao profissional para que serve cada ultrassom e o que as medidas significam para você.
8 terms · EN/PT/ES
```

## Exemplo de entrada

Veja [`exemplo/`](exemplo/) — dados fictícios e fixos (data de referência 2026-12-17), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | verificação de saúde `{"ok":true,"agente":"ara1161","porta":11610}` |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/explain` | explica um termo em linguagem simples |

## Testes

```bash
make check
```

Núcleo, API, dicionários trilíngues e READMEs são cobertos pelos testes.

## Privacidade

Tudo roda na sua máquina, só em `127.0.0.1`. Sem contas, sem telemetria, sem chamadas de rede externa; seus dados nunca saem do computador.

## Limites honestos

Não substitui obstetra nem qualquer profissional de saúde. Apenas organiza as informações que você fornece; diante de sintomas, dor, sangramento, redução dos movimentos do bebê ou qualquer preocupação, procure atendimento profissional sem demora.

## Licença

MIT — veja [LICENSE](LICENSE).
