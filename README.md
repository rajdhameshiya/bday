# Premium Birthday Story

A premium, mobile-first interactive birthday website built with Next.js, React,
TypeScript, Tailwind CSS, Framer Motion, and Lucide Icons.

Live site:
https://premium-birthday-story.rajdhameshiya.chatgpt.site

## Features

- Full-screen snap-scrolling birthday journey
- Animated hero with moving stars
- Swipeable polaroid gallery with fullscreen lightbox
- Trait cards, magazine-style section, animated letter, and night-sky compliments
- Birthday wish generator with 100 unique wishes before repeats
- Elegant confetti, optional ambient sound, loading animation, and reduced-motion support

## Customize

- Name, letter, gallery captions, traits, and colors:
  `data/siteConfig.ts`
- Compliments:
  `data/compliments.json`
- Wishes:
  `data/wishes.json`
- Photos:
  replace the files in `public/photos`

## Development

```bash
npm install
npm run dev
```

## Validate

```bash
npm run lint
npm run build
npm test
```
