![Skills](assets/cover.png)

# find-references 한국판

[ibelick/skills](https://github.com/ibelick/skills)(Julien Thibeaut, MIT)의 `find-references`가 한국 자료도 찾도록 고친 사본입니다. 나머지 스킬은 원본 그대로입니다.

```sh
npx -y skills add seaflo42-coder/find-references-korea --skill find-references -g -a claude-code -y
```

Codex는 `claude-code`를 `codex`로 바꿉니다. Node 18 이상과 Chrome, Edge, Brave, Chromium 중 하나가 필요합니다.

**바뀐 점**

- `korea` 검색 추가: 디자인플러스, 타이포그래피 서울, 국립중앙박물관, 국가유산청. 계정이나 키가 필요 없습니다.
- `appstore`를 한국어로 찾으면 한국 앱스토어에서 찾습니다.
- 한국어로 부탁하면 한국 자료를 함께 넣도록 안내문을 고쳤습니다.
- 자동 수집을 막아 둔 노트폴리오 갤러리는 열지 않습니다.

출처가 살아 있는지는 `node skills/find-references/korea.test.mjs`로 봅니다. 찾은 이미지의 권리는 각 원작자와 기관에 있으니 쓰기 전에 이용 조건을 확인하세요.

아래는 원본 설명입니다.

# Skills

Making things with agents.

Browse them on [UI Skills](https://www.ui-skills.com/skills/ibelick).

## Install

```sh
npx skills add ibelick/skills
```

From a local checkout, run `npx skills add .` in the repo root.

## Skills

- [find-references](skills/find-references/SKILL.md) — Find references for anything you share: an image, a site, a quote, a song, an idea. Each one links to its source, on a canvas.
- [refine-taste](skills/refine-taste/SKILL.md) — Bring a taste canvas closer to the original, one version at a time, on its own or from your comments. Needs extract-taste.
- [extract-taste](skills/extract-taste/SKILL.md) — Turn a site, image or video into a canvas of its taste: palette, fonts, type and key elements, rebuilt in real code.
- [session-reels](skills/session-reels/SKILL.md) — Turn past coding-agent sessions into a swipeable feed of short reels.
- [filming-software](skills/filming-software/SKILL.md) — Make product films with camera moves, hard cuts, and frame-by-frame rendering.
- [photographing-software](skills/photographing-software/SKILL.md) — Make photographic images of software on realistic device screens.
- [device-frames](skills/device-frames/SKILL.md) — Frame screenshots, videos, and live mockups in device hardware.
- [create-canvas](skills/create-canvas/SKILL.md) — Build a freeform canvas to explore and compare ideas.
- [component-canvas](skills/component-canvas/SKILL.md) — Explore live UI components and their variants in a pan-and-zoom canvas.
- [create-design-md](skills/create-design-md/SKILL.md) — Document an existing product’s design tokens and conventions in `DESIGN.md`.
- [improve-ui](skills/improve-ui/SKILL.md) — Audit a product surface and write implementation plans for verified UI issues.
- [ui-skills-root](skills/ui-skills-root/SKILL.md) — Find the smallest useful set of UI skills for a task.
- [baseline-ui](skills/baseline-ui/SKILL.md) — Clean up spacing, hierarchy, typography, and layout.
- [fixing-accessibility](skills/fixing-accessibility/SKILL.md) — Audit and fix accessibility issues in interfaces.
- [fixing-metadata](skills/fixing-metadata/SKILL.md) — Fix page metadata, search previews, and social share cards.
- [fixing-motion-performance](skills/fixing-motion-performance/SKILL.md) — Diagnose and fix animation jank.

## License

[MIT](LICENSE)
