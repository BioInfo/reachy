<p align="center">
  <img src="assets/banner.png" alt="Reachy Mini" width="600"/>
</p>

<h1 align="center">Reachy Mini Apps</h1>

<p align="center">
  Three apps for the Reachy Mini desk robot, for people who own one or want to try it in simulation.
</p>

<p align="center">
  <a href="https://www.runreachyrun.com"><img src="https://img.shields.io/badge/Site-runreachyrun.com-00d4aa?style=for-the-badge" alt="runreachyrun.com"></a>
  <a href="https://huggingface.co/spaces/pollen-robotics/Reachy_Mini"><img src="https://img.shields.io/badge/Reachy_Mini-App_Store-yellow?style=for-the-badge" alt="App Store"></a>
</p>

<p align="center">
  <a href="https://github.com/BioInfo/reachy/stargazers"><img src="https://img.shields.io/github/stars/BioInfo/reachy?style=social" alt="Stars"></a>
  <a href="https://github.com/BioInfo/reachy/fork"><img src="https://img.shields.io/github/forks/BioInfo/reachy?style=social" alt="Forks"></a>
  <a href="https://huggingface.co/RyeCatcher"><img src="https://img.shields.io/badge/HuggingFace-RyeCatcher-yellow?logo=huggingface" alt="HuggingFace"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.11+-3776AB?logo=python&logoColor=white" alt="Python">
  <img src="https://img.shields.io/badge/Robot-Reachy%20Mini%20Lite-00d4aa" alt="Robot">
  <img src="https://img.shields.io/badge/License-MIT-yellow" alt="License">
</p>

---

## Apps

You can install all three from Hugging Face.

| App | What it does | Install |
|:----|:-------------|:--------|
| [**Focus Guardian**](apps/focus-guardian/) | Sits with you while you work and nudges you when you leave your desk | `pip install git+https://huggingface.co/spaces/RyeCatcher/focus_guardian` |
| [**DJ Reactor**](apps/dj-reactor/) | Dances to your music | `pip install git+https://huggingface.co/spaces/RyeCatcher/dj_reactor` |
| [**Hey, Reachy**](apps/hey-reachy/) | Listens for a wake word, then talks with you | `pip install git+https://huggingface.co/spaces/RyeCatcher/hey_reachy` |

### Focus Guardian

- Focus sessions of 5 to 60 minutes, then a break
- Watches for movement where you sit, using the robot's camera
- Nudges you when you've been gone for a few seconds
- Celebrates when you finish

### DJ Reactor

- Finds the beat and its speed as the music plays
- Bass sways the body, mids move the head, treble bounces the antennas
- Seven genres, each with its own way of moving
- Plays along with your microphone, or with your computer's own sound through [BlackHole](https://existential.audio/blackhole/)

### Hey, Reachy

- The wake word runs on your machine and needs no account
- Works with any OpenAI-compatible model and speech endpoint. You bring your own.
- Answers from the robot's speaker and nods while it talks

It started as an app called Echo. The old code is in [`apps/hey-reachy/legacy_v1`](apps/hey-reachy/legacy_v1/) for reference and doesn't run.

---

## Quick start

### Prerequisites

- macOS or Linux
- [Git LFS](https://git-lfs.com)
- Python 3.11 or newer
- [Reachy Mini Desktop App](https://github.com/pollen-robotics/reachy-mini-desktop-app) (optional)

### Setup

```bash
# Create a virtual environment
python3 -m venv venv
source venv/bin/activate

# Install the robot's SDK, with the simulator
pip install "reachy-mini[mujoco]"
```

### Run an app

```bash
# Install an app
pip install git+https://huggingface.co/spaces/RyeCatcher/dj_reactor

# Start the daemon (the program that talks to the robot)
python -m reachy_mini.daemon.app.main --sim --headless

# Open dashboard at http://localhost:8000
# Find the app under "Applications"
```

### On the real robot

Plug the robot into its power supply, connect the USB cable, and leave out `--sim`:

```bash
reachy-mini-daemon
```

The same code works in simulation and on the robot.

---

## The build log

[runreachyrun.com](https://www.runreachyrun.com) has the timeline, my notes from each session, and the prompts I used with Claude Code. Its code is in [`apps/runreachyrun`](apps/runreachyrun/).

---

## Documentation

| Document | What's in it |
|:---------|:-------------|
| [API cheatsheet](docs/README.md) | The calls you'll use most |
| [Python SDK](docs/sdk/python-sdk.md) | Movement, camera, sound and recording |
| [Core concepts](docs/sdk/core-concepts.md) | How the parts fit together, and the safe limits |
| [Publishing apps](docs/publishing-reachy-apps.md) | Putting your app on Hugging Face |
| [Troubleshooting](docs/troubleshooting.md) | Common problems and fixes |

---

## Code examples

### Move the robot

```python
from reachy_mini import ReachyMini
from reachy_mini.utils import create_head_pose

with ReachyMini() as mini:
    # Look around
    mini.goto_target(
        head=create_head_pose(z=20, roll=10, mm=True, degrees=True),
        duration=1.0
    )

    # Wiggle antennas
    mini.goto_target(antennas=[0.6, -0.6], duration=0.3)
    mini.goto_target(antennas=[-0.6, 0.6], duration=0.3)
```

### Make your own app

```bash
reachy-mini-app-assistant create my_app
```

See [Publishing Apps](docs/publishing-reachy-apps.md) for the rest.

---

## Resources

<table>
  <tr>
    <td align="center"><a href="https://www.runreachyrun.com"><img src="https://img.shields.io/badge/Site-runreachyrun.com-00d4aa" alt="runreachyrun.com"/></a></td>
    <td align="center"><a href="https://huggingface.co/RyeCatcher"><img src="https://img.shields.io/badge/Apps-HuggingFace-yellow?logo=huggingface" alt="My Apps"/></a></td>
    <td align="center"><a href="https://huggingface.co/spaces/pollen-robotics/Reachy_Mini"><img src="https://img.shields.io/badge/Official-App_Store-blue" alt="App Store"/></a></td>
  </tr>
  <tr>
    <td align="center"><a href="https://github.com/pollen-robotics/reachy_mini"><img src="https://img.shields.io/badge/GitHub-SDK-181717?logo=github" alt="SDK"/></a></td>
    <td align="center"><a href="https://discord.gg/2bAhWfXme9"><img src="https://img.shields.io/badge/Discord-Community-5865F2?logo=discord&logoColor=white" alt="Discord"/></a></td>
    <td align="center"><a href="https://www.pollen-robotics.com/reachy-mini/"><img src="https://img.shields.io/badge/Web-Pollen_Robotics-00d4aa" alt="Website"/></a></td>
  </tr>
</table>

---

## License

MIT © [Justin Johnson](https://github.com/BioInfo)
