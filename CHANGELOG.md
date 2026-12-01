# Changelog

All notable changes to this project will be documented in this file.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-01

### Added
- Layered TypeScript architecture under `src/` (`config`, `interfaces`, `utils`, `repositories`, `models`, `validators`, `services`, `controllers`, `routes`, `middlewares`).
- Persistent JSON disk storage for software incidents at `src/repositories/incidents.json`.
- Full CRUD REST endpoints at `/api/v1/incidents` and `/api/v1/incidents/:id` (`GET`, `POST`, `PUT`, `DELETE`).
- Input validation enforcing `title` (string), `priority` (`low` | `high`), and `resolved` (boolean).
- Security middleware with request logging and `x-api-key` verification (`401 Unauthorized` protection).
