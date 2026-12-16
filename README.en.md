# Graphs and Complexity

The Graphs and Complexity course of **Computer Science Practice**, a project with study material for
the Computer Engineering degree. It explains graph theory, the algorithms to traverse graphs and find
paths, and computational complexity. The content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/grafos/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with original examples. |
| Concepts | One card per concept: definitions, properties, algorithms… |
| Summary | A condensed version of each topic, for revision. |
| Exercises | Over 850 at three levels, with hints, instant checking and an explanation. Some are multiple choice; in others you write the result: a number, an order of vertices, a set or some edges. Each topic also has an exam. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the course bibliography. |

Everything is in Spanish and English. Spanish is the reference version.

## Syllabus

Eleven topics in three blocks:

**Foundations**

1. [Functions and counting](https://computer-science-practice.github.io/grafos/en/temario/tema-1/)
2. [Algorithms and their cost](https://computer-science-practice.github.io/grafos/en/temario/tema-2/)

**Graph theory**

3. [Graphs](https://computer-science-practice.github.io/grafos/en/temario/tema-3/)
4. [Traversals](https://computer-science-practice.github.io/grafos/en/temario/tema-4/)
5. [Connectivity](https://computer-science-practice.github.io/grafos/en/temario/tema-5/)
6. [Shortest paths](https://computer-science-practice.github.io/grafos/en/temario/tema-6/)
7. [Trees](https://computer-science-practice.github.io/grafos/en/temario/tema-7/)
8. [Minimum spanning trees](https://computer-science-practice.github.io/grafos/en/temario/tema-8/)
9. [Eulerian and Hamiltonian graphs](https://computer-science-practice.github.io/grafos/en/temario/tema-9/)

**Computational complexity**

10. [Complexity classes](https://computer-science-practice.github.io/grafos/en/temario/tema-10/)
11. [Reductions and NP-completeness](https://computer-science-practice.github.io/grafos/en/temario/tema-11/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises for each topic (one YAML file each, in both languages)
src/content/temas/       ← how many exercises of each level appear in practice and in the exam
astro.config.mjs         ← course configuration
```

The shared configuration, header, footer, formulas and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
