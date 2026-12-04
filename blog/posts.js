/**
 * ============================================================================
 * PROJECT BLOG POSTS DATA STORE
 * ============================================================================
 * Add new posts to the top of `window.BLOG_POSTS` so newest entries appear first.
 * Put images in `assets/blog/` (PNG, JPG, WebP, SVG, GIF) and reference them
 * with relative paths like `assets/blog/my-screenshot.png`.
 *
 * Supported block types inside `blocks`:
 *   - { type: 'heading', text: 'Section Heading' }
 *   - { type: 'paragraph', text: 'Supports **bold**, `inline code`, and [links](https://...).' }
 *   - { type: 'image', src: 'assets/blog/example.png', alt: 'Alt text', caption: 'Optional caption' }
 *   - { type: 'code', language: 'java', filename: 'Service.java', code: '...' }
 *   - { type: 'list', ordered: false, items: ['First **item**', 'Second `item`'] }
 *   - { type: 'callout', title: 'Key Takeaway', text: 'Highlighted note...' }
 *   - { type: 'quote', text: 'Pull quote text...', attribution: 'Optional source' }
 * ============================================================================
 */
window.BLOG_POSTS = [
  {
    slug: 'building-ecco',
    title: 'Building Ecco',
    date: '2026-12-04',
    readTime: '2 min read',
    tags: ['Ecco', 'AI', 'Gemini', 'Mistral'],
    coverImage: 'assets/blog/ecco-mistral-cli.jpg',
    coverAlt: 'macOS desktop showing Ecco Java CLI running locally with Ollama pulling and serving the Mistral model alongside Activity Monitor memory usage',
    coverCaption: 'Running Ecco locally (java -jar target/ecco-cli.jar) backed by Ollama serving Mistral on an 8 GB Mac.',
    summary:
      'Why I built Ecco—a CLI chatbot built in Antigravity using Gemini models—to practice AI-human collaboration as a software engineer.',
    blocks: [
      {
        type: 'paragraph',
        text:
          "I like computer science because it gives me the power to build useful things. When I worked in tax, I wanted technology that would help solve my problems. In particular, it can be difficult to manually check every Excel formula, and there are many human steps that could cause an issue. More generally, I want to know if what I am doing is correct, but that can be difficult to verify manually. I thought that if I could automate tasks, I could ensure everything was right 100% of the time. To that end, I learned VBA and worked on several automation projects. However, my knowledge was limited, so I decided to return to school to complete CS undergraduate coursework—rather than an entire Bachelor's degree—followed by a Master's in CS."
      },
      {
        type: 'paragraph',
        text:
          'After that, I started working as a software engineer just as AI began to take off for coding. That process has only accelerated. Until now, I have felt conflicted about AI for coding because part of being an engineer felt like proving myself by building things manually. Also, AI felt fuzzy—how could I know what it produces is 100% correct? However, part of maturing as a software engineer has been realizing how rare perfection is. Software has bugs, systems are complex, and people have their own blind spots.'
      },
      {
        type: 'paragraph',
        text:
          'What we should try to do is build something useful while coming as close to 100% accuracy as possible, and for many of us, AI can help with that. It can examine code paths, prototype quickly, and, for me, know syntax better than I do. This does not diminish my role as a software engineer because I still need to point AI tooling in the right direction, challenge it, and learn from it. For example, I can learn syntax from it, while it can better understand a problem statement from me.'
      },
      {
        type: 'paragraph',
        text:
          'AI-human collaboration is a skill, so I wanted to build a project to practice it. Ecco is a CLI chatbot built in Antigravity using various Gemini models. Over time, I hope it can serve as a harness for my own learning and perhaps yours as well if you are reading this.'
      },
      {
        type: 'paragraph',
        text:
          'You can find Ecco here: [https://github.com/J-Rebs/ecco/tree/main](https://github.com/J-Rebs/ecco/tree/main). Two of my first lessons are (1) I need more RAM and (2) AI sometimes misses doc updates.'
      }
    ]
  }
];
