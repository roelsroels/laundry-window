# Changelog

All notable changes to Laundry Window are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.1.2] - 2026-12-22

### Fixed

- Request tomorrow’s EnergyZero prices directly instead of looking for them in today’s response. Suggestions use fresh data whenever requested, with no fixed publication-time cutoff.

## [1.1.1] - 2026-11-12

### Changed

- Market suggestions now rank every timer value by the weighted wholesale price across the complete programme instead of first selecting quarters near the day’s single minimum.
- Effectively equal full-programme prices now favour the earliest wash, and the displayed market window is aligned to the exact quarter-hours covering that complete schedule.

### Fixed

- Prevented an isolated cheap quarter from producing a short “cheap window” and a more expensive complete wash than an earlier, broader low-price period.
- Stopped market suggestions from presenting a 0%-overlap timer value when the selected machine cannot yet reach a future low-price window.
- Added a clear, bilingual machine-timer-limit state that confirms the programme fits the cheap window and shows the earliest useful time to prepare the machine.

## [1.1.0] - 2026-10-18

### Added

- Added CodeQL security scanning, scheduled link validation and a Lighthouse accessibility gate, each represented by a real workflow badge.
- Added a security policy, private vulnerability reporting, dependency alerts and automatic security fixes, a contributor guide, structured bug and washing-machine request forms, a pull request checklist and monthly GitHub Actions dependency updates.
- Added relevant project-health, community, issue and support badges while deliberately excluding vanity counters.

### Changed

- Updated and commit-pinned the GitHub Actions used for validation and Pages deployment.
- Replaced the third-party Buy Me a Coffee widget with an accessible first-party-styled link, eliminating its runtime JavaScript and Google Font requests and allowing a stricter Content Security Policy.
- Improved small-text contrast and corrected form semantics so the static page passes automated HTML and accessibility checks.

## [1.0.3] - 2026-08-31

### Fixed

- Updated every user-facing EnergyZero price-page link to its current `www.energyzero.nl/actuele-prijzen` location and added regression coverage for translated links.

## [1.0.2] - 2026-08-27

### Added

- Added a system-aware dark theme and a remembered light/dark switch in the site header.

## [1.0.1] - 2026-08-27

### Changed

- Made the semantic release the primary footer version while retaining the exact deployed build commit and branch for diagnostics ([#18](https://github.com/roelsroels/laundry-window/pull/18)).
- Documented the semantic-version update step for future releases.

### Added

- Added a Laundry Window favicon combining the washer-door and timer motifs in the site’s green, lime, cream and orange palette ([#22](https://github.com/roelsroels/laundry-window/pull/22)).

### Fixed

- Cache-bust every first-party CSS and JavaScript asset during GitHub Pages deployment, preventing stale browser files from showing an outdated footer or application interface ([#19](https://github.com/roelsroels/laundry-window/pull/19)).
- Corrected the committed static version metadata to identify the production environment and `main` branch instead of showing a development/local fallback on direct static hosts ([#21](https://github.com/roelsroels/laundry-window/pull/21)).

## [1.0.0] - 2026-08-24

### Added

- Created the dependency-free, browser-only Laundry Window calculator for translating a cheap electricity window and programme duration into an actionable washing-machine timer value.
- Added isolated, model-specific profiles for ten Dutch-priority washing machines from Samsung, Bosch, Hisense, AEG, Haier, Inventum, Beko and Siemens, including each model’s documented programme durations and timer behaviour ([#8](https://github.com/roelsroels/laundry-window/pull/8), [#11](https://github.com/roelsroels/laundry-window/pull/11)).
- Added support for both timer meanings—start delay and delayed finish—and for whole-hour, half-hour and model-specific increment sequences.
- Added locally remembered machine, preferred-programme, measured-duration and language choices without introducing a backend.
- Added live Dutch day-ahead electricity-price suggestions for today and tomorrow at exact quarter-hour resolution ([#3](https://github.com/roelsroels/laundry-window/pull/3), [#6](https://github.com/roelsroels/laundry-window/pull/6)).
- Added complete English and Dutch interfaces with a Netherlands/United Kingdom language selector ([#4](https://github.com/roelsroels/laundry-window/pull/4), [#5](https://github.com/roelsroels/laundry-window/pull/5)).
- Added a proportional green/orange timeline showing how much of a wash falls inside or outside the cheap-price window ([#5](https://github.com/roelsroels/laundry-window/pull/5)).
- Added model compatibility details, source documentation, desktop/mobile screenshots and a reusable AI prompt for contributing another washing-machine profile ([#10](https://github.com/roelsroels/laundry-window/pull/10)).
- Added the Buy Me a Beer footer button, GitHub repository link and project funding metadata ([#2](https://github.com/roelsroels/laundry-window/pull/2)).
- Added an isolated `html/` public web root, nginx example configuration, automated validation and GitHub Pages deployment ([#1](https://github.com/roelsroels/laundry-window/pull/1)).
- Added a footer build badge identifying the exact deployed commit and branch ([#17](https://github.com/roelsroels/laundry-window/pull/17)).

### Changed

- Switched the Dutch market-price provider from the lagging Utilitarian mirror to EnergyZero’s public API and clarified that displayed prices are raw wholesale prices excluding taxes, supplier fees, markups and other additions.
- Changed automatic suggestions to prioritize a complete fit inside the cheap-price window before considering a cheaper partial fit ([#9](https://github.com/roelsroels/laundry-window/pull/9)).
- Changed market suggestions to choose the earliest fully fitting wash that can be configured immediately; manually entered windows retain their own timing calculation ([#14](https://github.com/roelsroels/laundry-window/pull/14), [#15](https://github.com/roelsroels/laundry-window/pull/15), [#16](https://github.com/roelsroels/laundry-window/pull/16)).
- Set the default edge safety margin to zero while retaining optional 10, 15 and 30-minute margins.

### Fixed

- Corrected cheap-window boundaries so market suggestions use exact 15-minute intervals rather than arbitrary minute offsets ([#4](https://github.com/roelsroels/laundry-window/pull/4)).
- Corrected coverage warnings and timeline colouring when only part of a programme falls inside the cheap window ([#4](https://github.com/roelsroels/laundry-window/pull/4), [#5](https://github.com/roelsroels/laundry-window/pull/5)).
- Corrected immediate-start handling when starting now is the best valid option ([#7](https://github.com/roelsroels/laundry-window/pull/7)).
- Corrected whole-hour timer rounding and removed suggestions that required returning to the washing machine later ([#12](https://github.com/roelsroels/laundry-window/pull/12), [#16](https://github.com/roelsroels/laundry-window/pull/16)).
- Added a clear “no cheap window left today” result instead of recommending an immediate wash after the identified window had expired ([#13](https://github.com/roelsroels/laundry-window/pull/13)).
- Applied scheduling fixes generically across all brands and timer modes rather than special-casing individual Samsung or Bosch profiles ([#14](https://github.com/roelsroels/laundry-window/pull/14)).

[Unreleased]: https://github.com/roelsroels/laundry-window/compare/v1.1.2...HEAD
[1.1.2]: https://github.com/roelsroels/laundry-window/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/roelsroels/laundry-window/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/roelsroels/laundry-window/compare/v1.0.3...v1.1.0
[1.0.3]: https://github.com/roelsroels/laundry-window/compare/v1.0.2...v1.0.3
[1.0.2]: https://github.com/roelsroels/laundry-window/compare/v1.0.1...v1.0.2
[1.0.1]: https://github.com/roelsroels/laundry-window/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/roelsroels/laundry-window/releases/tag/v1.0.0
