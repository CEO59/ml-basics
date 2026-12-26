# Musabe Boys' Secondary School Progress Portal

A responsive, browser based demo portal for recording test scores and viewing academic progress. It is built with plain HTML, CSS and JavaScript, so it needs no package install or paid hosting plan to preview.

## Open the website

Open `index.html` in a modern browser. To run it from a local server, open a terminal in this folder and run:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Demo sign in details

All names, accounts and marks below are fictional. Passwords are case sensitive.

### Teacher accounts

| Name | Username | Password |
| --- | --- | --- |
| Rehema Nyerere | `teacher1` | `Musabe2026!` |
| Peter Mushi | `teacher2` | `Teach456!` |

Teachers can record new scores, browse the scorebook, and view a separate school wide ranking from highest average to lowest.

### Parent accounts

| Parent | Child | Username | Password |
| --- | --- | --- | --- |
| Mariam Joseph | Amani Joseph | `mariam.joseph` | `Parent123!` |
| Emmanuel Baraka | Baraka Emmanuel | `emmanuel.baraka` | `Parent234!` |
| Neema Peter | Daniel Peter | `neema.peter` | `Parent345!` |
| Grace Michael | Elia Michael | `grace.michael` | `Parent456!` |
| David Faraji | Faraji David | `david.faraji` | `Parent567!` |
| Asha Ibrahim | Hassan Ibrahim | `asha.ibrahim` | `Parent678!` |
| Samuel Juma | Juma Samuel | `samuel.juma` | `Parent789!` |
| Moses Kelvin | Kelvin Moses | `moses.kelvin` | `Parent890!` |

## Included in the demo

- Separate teacher and parent sign in and dashboards.
- Fictional Form IV students with starting scores in seven subjects.
- Score entry for any student, with assessment name, date, achieved score and maximum score.
- Automatic percentage and average calculations, plus a teacher only ranking page.
- Parent accounts scoped to one child's results, with subject averages and assessment history.
- Changes persist in the current browser using local storage. Use a different browser or clear this site's local storage to restore the sample dataset.

Subject list: Mathematics, English Language, Physics, Chemistry, Biology, History and Geography. A student's overall average is the mean of their subject averages, so adding a second assessment in one subject does not give that subject extra weight.

This is a front end preview. The usernames and passwords are visible in its source code and are not suitable for real student records. A live school deployment needs server side authentication, a database, encrypted connections, access controls and backups.
