# clean-code

Code for the DevLab **system design** lesson. The slides explain the ideas; this repo shows what they
look like in real code. Every example is small on purpose: read it, run the tests, change things.

```bash
pnpm install
pnpm test          # all examples, no database or Docker needed
```

## Principles

| #   | Folder                               | The idea in one line                                                                           |
| --- | ------------------------------------ | ---------------------------------------------------------------------------------------------- |
| 01  | `examples/01-single-source-of-truth` | Define every fact once; everything else imports it                                             |
| 02  | `examples/02-open-closed`            | Add behavior by adding entries, not by editing `if`s; protect what will change behind a module |
| 03  | `examples/03-dependency-injection`   | Don't create what you depend on — receive it                                                   |

## Patterns

| #   | Folder                       | The idea in one line                                             | Try it                  |
| --- | ---------------------------- | ---------------------------------------------------------------- | ----------------------- |
| 04  | `examples/04-worker`         | Answer now, do the slow work in the background                   | `pnpm worker:demo`      |
| 05  | `examples/05-temporal`       | A multi-step process that survives crashes and can wait for days | see its README          |
| 06  | `examples/06-object-storage` | Files go to a bucket via presigned URLs; the DB keeps the key    | `pnpm test examples/06` |
| 07  | `examples/07-cache`          | Keep a copy of slow reads close by — and know when it's stale    | `pnpm cache:demo`       |

## Red-flag PRs

The open pull requests in this repo are **intentionally bad**. Each one breaks a principle from the
lesson in a way that looks innocent in a real code review. Read the diff, find the problem, then open
the "DevLab: what's wrong here?" section in the PR description.
