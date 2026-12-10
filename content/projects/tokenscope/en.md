# Tokenscope

A shared workspace where engineering teams see what their use of language models costs: applications send usage traces, and Tokenscope estimates the cost, charts it live and answers questions about it.

## Problem

Teams that build on language models pay for every token, but the bill rarely says which application, workflow or model the money went to. Tokenscope collects a trace of each call to a model (the provider and model, the workflow, the token counts, the latency and the outcome), and turns those traces into an estimated cost that the whole team can explore.

## Constraints

We built it at École 42, as a team of five, in sprints: each ticket had one owner, and a teammate reviewed every pull request before it was merged. The features had to come from the school's list of modules for the project.

The costs are estimates from historical catalogue prices, not billing totals. The assistant may only see the data that the person asking is allowed to see, and the keys to the language model provider never leave the server.

## Design

The frontend is React and TypeScript, the backend NestJS, and the data lives in PostgreSQL, all started together with Docker Compose.

I set up the foundations of the interface: Tailwind CSS and a shadcn/ui preset for the colours, type and corners, with a dark mode, and the first shared components (buttons, fields, labels and cards) on the sign-in and sign-up pages.

## Build

I built authentication from end to end. In the browser: the sign-up and sign-in pages, with form validation, and routes that send visitors who are not signed in to sign up. On the server: the NestJS module behind them, which hashes passwords with Argon2, issues signed JWT access tokens, and guards every route that is not marked as public. I then connected the pages to this API, in place of the mock data they started with.

I also built the backend of the dashboard assistant. For each question, it builds a snapshot of the project's analytics for the dates and filters selected, limited to what the person asking may see, and streams Gemini's answer back to the browser as it is written. Without Gemini credentials, it says that the assistant is unavailable, and the rest of the application keeps working.

![The dashboard assistant beside the cost charts, working out the median daily cost from the project’s figures](assistant.jpg)

## Testing

Each part of authentication has unit tests: the services, the tokens, the JWT guard, and the sign-in and sign-up data. End-to-end tests run the API against a real database, and further tests check the ticket's acceptance criteria. In the browser, tests cover the API calls, the HTTP client and the signed-in state. The assistant is tested with a fake language model, real sockets and PostgreSQL.

## Results

Tokenscope runs as one Docker Compose stack, served over HTTPS. A team can sign up, gather its projects in an organization, send traces through the public API, and follow the estimated cost, tokens, latency and errors on a live dashboard, exported as CSV or PDF. Anyone in the project can ask the assistant about these figures, and its answers draw only on data they are allowed to see.
