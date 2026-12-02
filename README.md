# Daniel Hansson

Personal site for independent development work from January 2027.

It is a one-person practice site: when Daniel is free, three ways to hire him, and two products he can point at. The contact form does not store messages. It opens the visitor’s email app with a filled-in note.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:4180](http://localhost:4180).

## Edit the words

Public copy, the email address, and the case studies live in `lib/site.ts`. The inbox address is `createdbydaniel@gmail.com`. Change it there if you want notes sent somewhere else.

## Why this shape

A grid of projects asks a buyer to guess what you do. This site says it.

- One person, named, in Malmö.
- Available from January 2027. Conversations happen before that.
- The work, then a note to start a conversation.
- Two pieces of work, with what was actually owned. No invented metrics.
- A note that leaves in the visitor’s own email, so the site needs no form backend.

## Checks

```bash
npm test
npm run lint
npm run build
```
