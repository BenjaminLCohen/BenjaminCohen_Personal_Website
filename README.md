# Benjamin L. Cohen Portfolio

Professional portfolio site for Benjamin L. Cohen, built with Vite and React for Vercel hosting.

## Local Development

```bash
pnpm install
pnpm run dev
```

## Production Build

```bash
pnpm run build
```

Vercel can import this GitHub repository directly. The expected settings are:

- Framework preset: Vite
- Build command: `pnpm run build`
- Output directory: `dist`

## Optional Additions

- Add a current PDF resume at `public/assets/benjamin-cohen-resume.pdf` if you want a downloadable CV link.
- Replace or add project media in `public/assets/` as new research figures, talks, and publications become available.
- Update `src/content.js` when papers, awards, or positions change.
