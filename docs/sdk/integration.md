# Integrations & Apps

How to connect a language model, use the robot from other languages, and share an app.

## Building an App

The SDK comes with a command that creates, checks and publishes an app:

```bash
reachy-mini-app-assistant create my_app
```

See: [Make and Publish Reachy Mini Apps](https://huggingface.co/blog/pollen-robotics/make-and-publish-your-reachy-mini-apps)

## HTTP & WebSocket API

The daemon has a REST API, so you can control the robot from any language.

| Endpoint | Description |
|----------|-------------|
| `http://localhost:8000/docs` | Interactive API docs |
| `GET /api/state/full` | Get robot state |
| `ws://localhost:8000/api/state/ws/full` | WebSocket for real-time state |

## AI Experimentation

### Conversation Demo
Reference implementation combining VAD, LLMs, and TTS:
- [reachy_mini_conversation_demo](https://github.com/pollen-robotics/reachy_mini_conversation_demo)

### Tips
- Use `media_backend="no_media"` if just testing logic without video/audio
- The daemon REST API allows integration with any language/framework
- Publish apps to Hugging Face Spaces for community sharing
