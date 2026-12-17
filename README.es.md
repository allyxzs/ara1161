<p align="center"><img src="assets/demo.gif" alt="ARA 1161 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1161 logo" width="120"></p>

# ARA 1161 — Guía de Embarazo

**Palabras del embarazo en lenguaje sencillo — sin jerga, solo en tu máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1161/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1161 explica términos del embarazo en lenguaje sencillo en inglés, portugués y español, con un ejemplo cercano y una nota sobre cuándo preguntar a un profesional, además de una orientación simple semana a semana.

- Interfaz cian de hexágonos
- Glosario en lenguaje sencillo en EN/PT/ES con ejemplos
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión, gráfico SVG del propio código

## Interfaz

![ARA 1161](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo

Sin dependencias externas. Solo biblioteca estándar. (TypeScript en Node 22+, cero dependencias)

```bash
./bin/ara1161 demo
./bin/ara1161 explain exemplo/termo.json
./bin/ara1161 grafico > assets/grafico.svg
./bin/ara1161 serve   # http://127.0.0.1:11610
make check
```

## Demo determinista

```text
ARA 1161 — Guía de Embarazo (demo, 2026-12-17)
ecografía: Un examen indoloro que usa ondas de sonido para crear imágenes del bebé dentro del vientre. No usa radiación.
Como el sonar de un barco: los ecos vuelven y la máquina dibuja lo que 'escucha'.
Pregunta a tu profesional para qué sirve cada ecografía y qué significan las medidas para ti.
8 terms · EN/PT/ES
```

## Ejemplo de entrada

Consulta [`exemplo/`](exemplo/) — datos ficticios y fijos (fecha de referencia 2026-12-17), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | comprobación de estado `{"ok":true,"agente":"ara1161","porta":11610}` |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/explain` | explica un término en lenguaje sencillo |

## Pruebas

```bash
make check
```

El núcleo, la API, los diccionarios trilingües y los README están cubiertos por las pruebas.

## Privacidad

Todo funciona en tu máquina, solo en `127.0.0.1`. Sin cuentas, sin telemetría, sin llamadas de red externa; tus datos nunca salen del ordenador.

## Límites honestos

No sustituye a un obstetra ni a ningún profesional de la salud. Solo organiza la información que aportas; ante síntomas, dolor, sangrado, reducción de los movimientos del bebé o cualquier preocupación, busca atención profesional sin demora.

## Licencia

MIT — consulta [LICENSE](LICENSE).
