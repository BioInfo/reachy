---
title: Focus Guardian
emoji: "🎯"
colorFrom: purple
colorTo: blue
sdk: static
pinned: false
license: mit
short_description: "Productivity body-double - Reachy Mini keeps you focused!"
tags:
  - reachy_mini
  - reachy_mini_python_app
  - productivity
  - pomodoro
  - focus
---

# Focus Guardian

An app for the Reachy Mini robot. Reachy sits with you while you work, notices when you
leave your desk, and nudges you back.

## What it does

- **Focus sessions** of 5 to 60 minutes (25 by default), then a break.
- **Notices when you leave.** It watches for movement in the left 40% of the robot's
  camera picture, where you sit. No movement for a while counts as away.
- **Nudges you** with small moves of the head and antennas.
- **Celebrates** when you finish a session.
- **Keeps count** of your sessions, focus minutes and nudges.

You can point it at a vision model instead, which looks at the camera picture to see
whether you're working. Set `FG_VLM_BASE_URL` and `FG_VLM_MODEL` for that.

## Running

```bash
# Install
pip install git+https://huggingface.co/spaces/RyeCatcher/focus_guardian

# Start the daemon
reachy-mini-daemon
```

Open the dashboard at http://localhost:8000, find **Focus Guardian**, and start it. Its own
page is at http://localhost:7862 while it runs.

From a copy of this repo, run `pip install -e apps/focus-guardian` instead. To get the full web
page there, build it once: `cd apps/focus-guardian/focus_guardian/web && npm install && npm run build`.

## Settings

Set these in the environment. The page can change most of them while the app runs.

| Setting | Env | Default | Notes |
|---------|-----|---------|-------|
| Work | `FG_DURATION_MIN` | 25 | minutes |
| Break | `FG_BREAK_MIN` | 5 | minutes, 0 for none |
| Time away before a nudge | `FG_DISTRACTION_GRACE_S` | 5 | seconds |
| Time between nudges | `FG_NUDGE_COOLDOWN_S` | 20 | seconds |
| Camera | `FG_CAMERA_ENABLED` | on | off runs it as a timer |
| Sound | `FG_SOUND_ENABLED` | off | the robot's sounds are loud |
| Where you sit | `FG_MOTION_ROI_LEFT`, `FG_MOTION_ROI_RIGHT` | 0.0, 0.4 | part of the picture to watch |
| Page port | `FG_UI_PORT` | 7862 | |

## License

MIT License
