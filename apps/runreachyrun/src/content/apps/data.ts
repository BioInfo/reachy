import { AppPage } from "@/types";

export const appsData: AppPage[] = [
  {
    slug: "focus-guardian",
    title: "Focus Guardian",
    tagline: "A robot that keeps you on task",
    description:
      "Reachy sits with you while you work, notices when you get distracted, and nudges you back with small movements. It's based on body doubling, a technique people with ADHD use to focus.",
    status: "live",
    icon: "Target",

    huggingFaceUrl: "https://huggingface.co/spaces/RyeCatcher/focus_guardian",
    githubUrl: "https://github.com/BioInfo/reachy/tree/main/apps/focus-guardian",

    screenshots: [],

    features: [
      {
        icon: "Eye",
        title: "Attention Tracking",
        description:
          "Tracks your head pose to notice when you look away from the screen. Reachy reacts with a curious or encouraging look.",
      },
      {
        icon: "Timer",
        title: "Focus Timer",
        description:
          "Set your own work and break lengths. Reachy wiggles its antennas when you finish a session.",
      },
      {
        icon: "Smile",
        title: "Robot Expressions",
        description:
          "Nods, tilts and antenna dances that change with how focused you are.",
      },
      {
        icon: "BarChart3",
        title: "Session History",
        description:
          "See when you focus best and what breaks your concentration.",
      },
    ],

    howItWorks: [
      {
        step: 1,
        title: "Start a Focus Session",
        description:
          "Launch the app and set how long you want to work. Reachy settles down next to you.",
      },
      {
        step: 2,
        title: "Get to Work",
        description:
          "The camera tracks your head pose. While you're focused, Reachy mostly stays still.",
      },
      {
        step: 3,
        title: "Get a Nudge",
        description:
          "If you look away too long, Reachy tilts its head or waggles an antenna.",
      },
      {
        step: 4,
        title: "Take Your Break",
        description:
          "Finish your session and Reachy celebrates with you.",
      },
    ],

    prerequisites: [
      "Reachy Mini Lite (physical robot or simulation)",
      "Python 3.10+",
      "Webcam for head pose detection",
      "Reachy daemon running on port 8000",
    ],

    quickStart: `# Clone the repo
git clone https://github.com/BioInfo/reachy.git
cd reachy/apps/focus-guardian

# Install dependencies
pip install -r requirements.txt

# Run with simulation
python app.py --simulation

# Run with physical robot
python app.py`,

    configuration: `# config.py options
WORK_DURATION = 25  # minutes
BREAK_DURATION = 5  # minutes
DISTRACTION_THRESHOLD = 3  # seconds before nudge
CELEBRATION_INTENSITY = "medium"  # low, medium, high`,

    troubleshooting: [
      {
        problem: "Camera not detected",
        solution:
          "Ensure your webcam is connected and not in use by another app. Try specifying the camera index: --camera 1",
      },
      {
        problem: "Robot not responding",
        solution:
          "Check that the Reachy daemon is running: curl http://localhost:8000/health-check",
      },
      {
        problem: "Head pose jittery",
        solution:
          "Improve lighting conditions. The head pose model works best with even, front-facing light.",
      },
    ],

    techStack: ["Python", "Gradio", "MediaPipe", "OpenCV", "Reachy SDK"],

    journalEntries: ["focus-guardian-prd", "camera-debugging"],
    timelineNodes: ["focus-guardian-concept", "camera-issues"],

    claudeContributions: [
      {
        title: "Expressions",
        description:
          "Matched focus states to robot expressions, and wrote 12 expressions with smooth transitions.",
        prompt:
          "Help me design expressions that feel supportive, not judgmental",
      },
      {
        title: "Head Pose",
        description:
          "Used MediaPipe face mesh to estimate head pose live, including when part of the face is hidden.",
      },
    ],

    learnings: [
      "Body doubling works with a robot too. Feeling watched helps you focus.",
      "Small movements work best, because big ones are distracting.",
      "Head pose detection is very sensitive to lighting.",
    ],

    lastUpdated: "2025-12-21",
  },

  {
    slug: "dj-reactor",
    title: "DJ Reactor",
    tagline: "Reachy dances to your music",
    description:
      "Play some music and Reachy dances to it. The app finds the beat and the frequencies, and turns them into head bobs, antenna waggles and LED colors.",
    status: "live",
    icon: "Music",

    huggingFaceUrl: "https://huggingface.co/spaces/RyeCatcher/dj_reactor",
    githubUrl: "https://github.com/BioInfo/reachy/tree/main/apps/dj-reactor",

    screenshots: [],

    features: [
      {
        icon: "AudioWaveform",
        title: "Audio Analysis",
        description:
          "Splits live audio into bass, mid and treble with an FFT.",
      },
      {
        icon: "Disc3",
        title: "Beat Detection",
        description:
          "Finds beats and tempo changes. Reachy bobs its head on the beat and moves more when the music has more energy.",
      },
      {
        icon: "Palette",
        title: "LED Colors",
        description:
          "The antenna LEDs follow the music: red for bass, green for mids, blue for highs.",
      },
      {
        icon: "Sparkles",
        title: "Dance Moves",
        description:
          "Preset moves that blend with the music, from a small sway to full party mode.",
      },
    ],

    howItWorks: [
      {
        step: 1,
        title: "Audio Input",
        description:
          "Use your microphone, system audio or a file.",
      },
      {
        step: 2,
        title: "Frequency Analysis",
        description:
          "An FFT splits the audio into bands. Bass moves the head, and highs set the antenna speed.",
      },
      {
        step: 3,
        title: "Beat Sync",
        description:
          "Onset detection finds the beats, and the robot stays on them even when you can't.",
      },
      {
        step: 4,
        title: "Movement",
        description:
          "Head position, antenna angles and LED colors all update live.",
      },
    ],

    prerequisites: [
      "Reachy Mini Lite (physical robot or simulation)",
      "Python 3.10+",
      "Audio input (microphone or system audio)",
      "Reachy daemon running on port 8000",
    ],

    quickStart: `# Clone the repo
git clone https://github.com/BioInfo/reachy.git
cd reachy/apps/dj-reactor

# Install dependencies
pip install -r requirements.txt

# Run with microphone input
python app.py --input mic

# Run with audio file
python app.py --input file --file path/to/song.mp3`,

    configuration: `# config.py options
AUDIO_INPUT = "mic"  # mic, system, file
SENSITIVITY = 0.7  # 0.0-1.0, how reactive
MOVEMENT_SCALE = 1.0  # movement amplitude multiplier
LED_ENABLED = True
BEAT_SYNC = True`,

    troubleshooting: [
      {
        problem: "No audio detected",
        solution:
          "Check your audio input device. On macOS, you may need to grant microphone permissions in System Preferences.",
      },
      {
        problem: "Movements lag behind music",
        solution:
          "Reduce the FFT window size in config.py for lower latency. Trade-off is less frequency resolution.",
      },
      {
        problem: "LEDs not changing",
        solution:
          "LED control requires the physical robot. In simulation mode, LED changes are logged but not visible.",
      },
    ],

    techStack: ["Python", "Gradio", "NumPy", "librosa", "Reachy SDK"],

    journalEntries: ["dj-reactor-start"],
    timelineNodes: ["dj-reactor-start"],

    claudeContributions: [
      {
        title: "Audio Pipeline",
        description:
          "Designed the audio pipeline, with buffering, FFT analysis and movement in parallel threads.",
        prompt: "How do I process audio in real-time without blocking the robot control loop?",
      },
      {
        title: "Smooth Movement",
        description:
          "Wrote movement functions that blend with the audio, so the robot doesn't jerk from one move to the next.",
      },
    ],

    learnings: [
      "The audio buffer size takes some tuning. A small one misses beats and a large one makes the robot lag.",
      "A dancing robot is a lot of fun, even one with only a few joints.",
      "Waggling the antennas is expressive and barely wears the motors.",
    ],

    lastUpdated: "2025-12-20",
  },

  {
    slug: "hey-reachy",
    title: "Hey, Reachy",
    tagline: "Say hi, and the robot talks back",
    description:
      "A voice companion for Reachy Mini. Wake it with a word, talk, and it answers out loud from its own speaker, nodding while it speaks. You can use whichever language model you like.",
    status: "live",
    icon: "AudioLines",

    huggingFaceUrl: "https://huggingface.co/spaces/RyeCatcher/hey_reachy",
    githubUrl: "https://github.com/BioInfo/reachy/tree/main/apps/hey-reachy",

    screenshots: [],

    features: [
      {
        icon: "Mic",
        title: "Wake word",
        description:
          "openWakeWord is open source and runs on your machine, so the wake word needs no account or API key.",
      },
      {
        icon: "Cpu",
        title: "Bring your own model",
        description:
          "Point it at any OpenAI-compatible model, or wire in your own agent.",
      },
      {
        icon: "Volume2",
        title: "Speaks from the robot",
        description:
          "Replies come out of Reachy's speaker, and it keeps listening so you can go back and forth without waking it again.",
      },
      {
        icon: "Bot",
        title: "Small movements",
        description:
          "It nods slowly while it speaks and holds a level pose the rest of the time, with the antennas pinned.",
      },
    ],

    howItWorks: [
      {
        step: 1,
        title: "Wake",
        description:
          "Say the wake word, and Reachy starts listening.",
      },
      {
        step: 2,
        title: "Listen",
        description:
          "It records until you stop talking, then transcribes through an OpenAI-compatible endpoint.",
      },
      {
        step: 3,
        title: "Answer",
        description:
          "The model writes a short reply, and text-to-speech plays it from the robot's speaker.",
      },
      {
        step: 4,
        title: "Keep going",
        description:
          "It keeps listening for a few seconds after it replies, so you don't have to wake it again.",
      },
    ],

    prerequisites: [
      "Reachy Mini Lite (physical robot)",
      "Python 3.10+",
      "An OpenAI-compatible endpoint for chat + speech (your own gateway or provider)",
      "Reachy daemon running on port 8000",
    ],

    quickStart: `# Clone the repo
git clone https://github.com/BioInfo/reachy.git
cd reachy/apps/hey-reachy

# Install
pip install -e .

# Point it at your model + speech endpoint
export HEY_REACHY_LLM_BASE_URL=http://your-gateway:4000/v1
export HEY_REACHY_LLM_MODEL=your-model-id
export HEY_REACHY_LLM_API_KEY=your-key

# Start it from the dashboard, or:
curl -X POST http://127.0.0.1:8000/api/apps/start-app/hey_reachy`,

    configuration: `# environment (HEY_REACHY_*)
HEY_REACHY_OPENWW_MODEL=hey_jarvis   # keyless wake preset
HEY_REACHY_WAKE_THRESHOLD=0.4        # lower = more sensitive
HEY_REACHY_TTS_MODEL=kokoro          # speech out
HEY_REACHY_STT_MODEL=faster-whisper  # speech in
HEY_REACHY_VOICE=1                   # 0 to run mute`,

    techStack: ["Python", "openWakeWord", "faster-whisper", "Kokoro TTS", "FastAPI", "Reachy SDK"],

    journalEntries: [],
    timelineNodes: [],

    claudeContributions: [
      {
        title: "Shared voice layer",
        description:
          "Built shared/voice, which has the wake word, VAD, STT, TTS, the robot audio link, and a VoiceLoop that runs a turn. Other apps can use it too.",
        prompt:
          "Design a voice loop where the robot speaks from its own speaker and keeps the conversation going without re-waking.",
      },
      {
        title: "Model interface",
        description:
          "One Brain interface (respond(text, history) -> Reply) with a LiteLLM brain for any OpenAI-compatible endpoint and a CommandBrain for wiring in an agent. You can change the model without touching the app.",
      },
      {
        title: "Movement while speaking",
        description:
          "Cut the movement to a small, slow nod while speaking, and a level pose otherwise. The antennas stay pinned because they can hit the robot.",
      },
    ],

    learnings: [
      "I'd pick a fast model over a smart one for voice. If a reply takes three seconds, the robot feels broken.",
      "Audio kept falling back to the laptop because closing the speaker stream after each reply released the robot's audio device. Keeping the stream open fixed it.",
      "If the model writes *tilts head*, the robot reads it out loud. The prompt forbids stage directions, and the app strips any that get through.",
    ],

    lastUpdated: "2026-06-13",
  },
];

// Helper functions
export function getAppBySlug(slug: string): AppPage | undefined {
  return appsData.find((app) => app.slug === slug);
}

export function getAllAppSlugs(): string[] {
  return appsData.map((app) => app.slug);
}

export function getAppsByStatus(status: AppPage["status"]): AppPage[] {
  return appsData.filter((app) => app.status === status);
}
