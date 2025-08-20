# Source Code Structure

```
src/
├── api/                    # HTTP API layer
│   ├── routes/            # Route handlers
│   └── middleware/        # Express/Fastify middleware
├── core/                  # Core business logic
│   ├── config/           # Configuration management
│   └── types/            # TypeScript type definitions
├── services/             # Business services
│   ├── providers/        # Video source providers (YouTube, etc)
│   ├── storage/          # File and database storage
│   └── transcription/    # Transcription engines
├── utils/                # Utility functions and helpers
└── __tests__/            # Test files and fixtures
```

## Architecture Principles

- **Clean Architecture**: Clear separation between API, business logic, and external services
- **Dependency Injection**: Services depend on abstractions, not implementations
- **Single Responsibility**: Each module has one clear purpose
- **Testability**: All components are unit testable with minimal mocking