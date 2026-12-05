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
    slug: 'whats-your-freeway-exit',
    title: 'What’s Your Freeway Exit?',
    date: '2026-12-05',
    readTime: '4 min read',
    tags: ['Ecco', 'AI', 'Gemini', 'Mistral', 'Performance'],
    coverImage: 'assets/blog/ecco-8gb-mac-before-after.jpg',
    coverAlt: 'Comparison diagram of running local Mistral on an 8 GB Apple M2 Mac before (system freeze from wired GPU RAM) and after tuning Ecco CLI (Ministral 3B text-only with CPU mmap, capped KV cache, and auto-unload)',
    coverCaption: 'Before vs. after tuning Ecco to run Mistral locally on an 8 GB Apple M2 Mac (diagram generated with Gemini).',
    summary:
      'After tuning Ecco to run Mistral smoothly on an 8 GB MacBook with AI-suggested optimizations, what navigation apps taught me about AI-assisted coding and learning.',
    blocks: [
      {
        type: 'paragraph',
        text:
          'Following up on my last post, I said I needed more RAM. Ecco barely ran on my MacBook with 8GB of RAM and an earlier M-series chip. Then after an hour or so of prompting Neon in Antigravity, it runs fine. Here are the optimizations Neon came up with:'
      },
      {
        type: 'list',
        items: [
          'It moved from a larger Mistral model to a smaller one that is text-only.',
          'It shifted processing entirely onto the CPU with the ability to pull model weights from SSD memory (see: `mmap`).',
          'It limited the threads for processing.',
          'It capped the context window.',
          'It implemented more aggressive memory cleanup on exiting Ecco or switching models.',
          'It built out better profiling on startup for things like `HardwareProfile` and `MistralLocalProfile`.'
        ]
      },
      {
        type: 'image',
        src: 'assets/blog/ecco-mmap-8gb-ram.jpg',
        alt: 'Diagram explaining how mmap demand-paging keeps model layers in the OS page cache instead of wired GPU memory to prevent freezes on 8 GB RAM',
        caption: 'How mmap prevents freezes on 8 GB RAM by using pageable OS memory instead of pinned GPU memory (diagram generated with Gemini).'
      },
      {
        type: 'paragraph',
        text:
          'How long would it have taken me to come up with all these ideas on my own? I’m not sure. Some of my own worries about AI have related to not feeling I understand everything that happens. How do I know that Neon picked the best optimizations, and do I understand those optimizations in depth? It seems sometimes that AI takes a shortcut, and that I am not truly the one in control.'
      },
      {
        type: 'paragraph',
        text:
          'Well, that assumes I was ever perfectly knowledgeable to start, which, while flattering, is perhaps not very truthful. To refine the point, one time when I fretted about AI writing my code, someone pointedly remarked back to me, “Well, were you just copy-pasting code before?” That’s an uncomfortable thought, isn’t it?'
      },
      {
        type: 'paragraph',
        text:
          'Here is where I think an allegory is useful. Before we had navigation systems on our phones, we had maps. On those maps, we could learn to figure out a path from point A to point B. Perhaps when driving on the freeway we had to go a bit slower to make sure we could read signs and not miss our freeway exit. Now, we can use an app on our phones to quickly come up with the optimized route from A to B. We zoom down the freeway with the app letting us know the correct exit.'
      },
      {
        type: 'paragraph',
        text:
          'Does that mean we never learn the map of the world around us? I actually don’t think so. Using navigation makes things faster, but over time if we repeat a route over and over, we can learn the way ourselves. Eventually, we stop using navigation and we may even discover a route that is a bit better than what the navigation app said was optimized. In the end, the route the app gave us may or may not have been the best for us, but we sure did save a lot of time for a route that was good enough in the meantime.'
      },
      {
        type: 'paragraph',
        text:
          'I think in many ways using AI is similar. It provides real utility, and it does speed things up. Rather than me getting bogged down or overwhelmed in forum posts, AI can propose a path that seems somewhat optimal. It may even be the most optimal. My responsibility over time is to try and digest what it is doing and develop my own understanding. This will make me a better user of AI over time and develop my own understanding of how to solve a problem.'
      },
      {
        type: 'paragraph',
        text:
          'Rather than going slow and maybe missing my freeway exit, I can go faster with the help of AI acting as navigation. This does of course depend on AI producing some route that is optimal enough. For things like coding a side project and even in many work contexts, it’s already there.'
      },
      {
        type: 'paragraph',
        text:
          'That is not to say we should let AI determine the route for everything, and I wouldn’t claim to have enough knowledge to know when it will be ready for more things. That is beyond the scope of this. What I am trying to say is that AI in the narrow context of the tasks I have used it for does not have to mean I don’t learn or don’t have a say. Instead, I am saying it can save time while enabling me over time to catch up to it (at least to some degree). That, like navigation, seems like a good thing.'
      }
    ]
  },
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
