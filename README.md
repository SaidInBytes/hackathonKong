
# Kong Hackathon Project

This repository contains the codebase for our Kong Hackathon project. The project is built using a monorepo structure powered by Turborepo, and includes both backend and frontend applications, shared libraries, and configuration packages. Our goal is to deliver a modern, scalable solution leveraging TypeScript, Next.js, and best practices in software engineering.

## Team Members

- Aman Said
- Alexander Eklund
- Younnas Khatib
- Lana Abdulla

## Project Structure

This monorepo includes the following apps and packages:

- `apps/web`: Main web application built with Next.js
- `apps/docs`: Documentation site built with Next.js
- `apps/backend`: Backend service
- `packages/ui`: Shared React component library
- `packages/eslint-config`: Shared ESLint configuration
- `packages/typescript-config`: Shared TypeScript configuration

All packages and apps are written in TypeScript.

## Getting Started

To install dependencies and set up the project, run:

```sh
pnpm install
```

To build all apps and packages:

```sh
pnpm build
```

To start development mode for all apps and packages:

```sh
pnpm dev
```

## Remote Caching

Turborepo supports remote caching to speed up builds and share cache artifacts across machines. To enable remote caching, authenticate with Vercel:

```sh
npx turbo login
npx turbo link
```

## Useful Links

- [Turborepo Documentation](https://turbo.build/docs)
- [Next.js Documentation](https://nextjs.org/docs)

---

This project was developed for the Kong Hackathon 2025.

## Using this example

Run the following command:

```sh
npx create-turbo@latest
```

## What's inside?

This Turborepo includes the following packages/apps:

### Apps and Packages

- `docs`: a [Next.js](https://nextjs.org/) app
- `web`: another [Next.js](https://nextjs.org/) app
- `@repo/ui`: a stub React component library shared by both `web` and `docs` applications
- `@repo/eslint-config`: `eslint` configurations (includes `eslint-config-next` and `eslint-config-prettier`)
- `@repo/typescript-config`: `tsconfig.json`s used throughout the monorepo

Each package/app is 100% [TypeScript](https://www.typescriptlang.org/).

### Utilities

This Turborepo has some additional tools already setup for you:

- [TypeScript](https://www.typescriptlang.org/) for static type checking
- [ESLint](https://eslint.org/) for code linting
- [Prettier](https://prettier.io) for code formatting

### Build

To build all apps and packages, run the following command:

```
cd my-turborepo
pnpm build
```

### Develop

To develop all apps and packages, run the following command:

```
cd my-turborepo
pnpm dev
```

### Remote Caching

> [!TIP]
> Vercel Remote Cache is free for all plans. Get started today at [vercel.com](https://vercel.com/signup?/signup?utm_source=remote-cache-sdk&utm_campaign=free_remote_cache).

Turborepo can use a technique known as [Remote Caching](https://turbo.build/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup?utm_source=turborepo-examples), then enter the following commands:

```
cd my-turborepo
npx turbo login
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your Turborepo:

```
npx turbo link
```

## Useful Links

Learn more about the power of Turborepo:

- [Tasks](https://turbo.build/docs/core-concepts/monorepos/running-tasks)
- [Caching](https://turbo.build/docs/core-concepts/caching)
- [Remote Caching](https://turbo.build/docs/core-concepts/remote-caching)
- [Filtering](https://turbo.build/docs/core-concepts/monorepos/filtering)
- [Configuration Options](https://turbo.build/docs/reference/configuration)
- [CLI Usage](https://turbo.build/docs/reference/command-line-reference)
