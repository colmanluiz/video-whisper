## Endpoints

- `POST /transcriptions` - Start a new transcription job, based on engine (local or openAI Api) and options params.
- `GET /transcriptions/:id` - Get transcription status and results
- `GET /transcriptions/` - List all user's transcriptions

## Payloads

`POST /transcriptions` Request

```
{
  youtubeUrl: string;
  engine?: (local | openai);
  options?: {
    language?: string;
    model?: string;
    s3?: string;
  }
}
```

`GET /transcriptions/:id` Response

```
{
  id: string;
  status: (queued | processing | completed | failed);
  engine: (local | openai);
  createdAt: datetime;
}
```

`GET /transcriptions` Request

```
{
  userId: string;
}
```

`GET /transcriptions` Response

```
{
  userId: string;
  transcriptions: [{
    id: string;
    status: (queued | processing | completed | failed);
    engine: (local | openai);
    createdAt: datetime;
  }]
}
```

## Async

For handling async processing we'll use a queue (bullMQ) and user will be notified when the transcription will be ready. or in other hand, we can create something visual so that the user can keep up with the loading process.

## HTTP Status Codes

<!-- TODO: We need to improve the status code messages -->

- `POST /transcriptions` {
  201: "Successful request",
  400: "Bad request",
  401: "Unauthorized",
  403: "Forbbiden",
  404: "Not found",
  500: "Server Error",
  }

- `GET /transcriptions/:id` {
  200: "Successful request",
  400: "Bad request",
  401: "Unauthorized",
  403: "Forbbiden",
  404: "Not found",
  500: "Server Error",
  }

- `GET /transcriptions` {
  200: "Successful request",
  400: "Bad request",
  401: "Unauthorized",
  403: "Forbbiden",
  404: "Not found",
  500: "Server Error",
  }
