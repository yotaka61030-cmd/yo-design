# patterns/

Open this folder when building a page that follows a structure the system already has.
A pattern is a decision already made: which components go together, and where they sit.
In DSDS a pattern is `kind: entry`.

- [company-profile.dsds.yaml](company-profile.dsds.yaml): one-page company profile, built in `src/templates/CompanyProfile`
- [_template.dsds.yaml](_template.dsds.yaml): template for a new pattern

## Rules
- MUST point to components by id in `uses`, never by typing their name only in prose
- IF the page matches a pattern THEN MUST follow that pattern first, then adapt it to the feature
- SHOULD open the page that `refs` with `rel: demo` points to before starting
- A new template goes in `src/templates/<Name>/` with a story under `Templates/`, plus a pattern file here
