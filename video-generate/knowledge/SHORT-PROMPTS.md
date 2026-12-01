# Short prompts: books, topics and problems to videos

Works in Claude (Code or Desktop on this laptop), Codex and Antigravity. All three load the skill **`video-series`** automatically. In Codex you can also type `$video-series` in front.

| You want | Type this |
|---|---|
| Start a new book | `video-series: new book <Title> \| <path to PDF>` |
| Start a research topic | `video-series: new topic <Title> \| <what the videos must answer>` |
| Explain a problem | `video-series: new problem <Title> \| <describe the problem>` |
| From a YouTube video / lecture file | `video-series: new video-source <link or file path>` |
| From web articles | `video-series: new web <link> <link>` |
| Make the next video | `video-series: next video <Title>` |
| See progress | `video-series: status <Title>` |
| Let Codex do the next video in the background | `video-series: hand off <Title> to codex` |

Examples:

```
video-series: new book Deep Learning with Python | D:/My Agent/video-generate/knowledge/book/deep-learning-with-python.pdf
video-series: new topic How Solar Panels Work | what a solar cell is, why sunlight makes electricity, efficiency, cost in Cambodia
video-series: new problem Why My Forex Bot Loses on News Days | spreads widen, slippage, how to detect and avoid
video-series: next video Deep Learning with Python
```

What happens:
1. **new …** sets up the source only (no video yet): it extracts or researches, maps every lesson and fills the lesson order. Look over the lesson list it gives you.
2. **next video** makes ONE complete video, and shows you the Khmer script for OK before it makes the voice.
3. Repeat **next video** (or **hand off … to codex**) until the series is done.

Before **next video**, keep the voice worker running: `D:\My Agent\multi-ai-harness\Start-Narration-Worker.cmd`.
From Claude Desktop (cloud), also keep `D:\My Agent\video-generate\khmer-stats-video\Start-Agent-Runner.cmd` open, and ask: *"send this to codex through the mailbox: video-series: next video <Title>"*.
