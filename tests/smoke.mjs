import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("the static entrypoint references site assets, languages, and footer support", async () => {
  const html = await readFile(new URL("html/index.html", root), "utf8");
  assert.match(html, /<title>Laundry Window/);
  assert.match(html, /href="styles\.css"/);
  assert.match(html, /rel="icon" href="favicon\.svg" type="image\/svg\+xml"/);
  assert.match(html, /src="theme\.js"/);
  assert.match(html, /src="i18n\.js"/);
  assert.match(html, /src="machines\.js"/);
  assert.match(html, /src="market-prices\.js"/);
  assert.match(html, /src="version\.js"/);
  assert.match(html, /src="app\.js"/);
  assert.match(html, /Samsung WF702Y4BKWQ\/EN/);
  assert.match(html, /Bosch WAE284A7NL\/12/);
  assert.match(html, /id="machine-profile"/);
  assert.match(html, /Ten model profiles/);
  assert.match(html, /class="support-button"/);
  assert.match(html, /href="https:\/\/buymeacoffee\.com\/roels"/);
  assert.match(html, />🍺<\/span> Buy me a beer<\/a>/);
  assert.doesNotMatch(html, /cdnjs\.buymeacoffee\.com|fonts\.googleapis\.com/);
  assert.match(html, /EnergyZero/);
  assert.match(html, /https:\/\/www\.energyzero\.nl\/actuele-prijzen/);
  assert.doesNotMatch(html, /consumenten\.energyzero\.nl/);
  assert.match(html, /data-suggest-day="0"/);
  assert.match(html, /data-suggest-day="1"/);
  assert.match(html, /<option value="0" data-i18n="noMargin" selected>/);
  assert.doesNotMatch(html, /<option value="15"[^>]*selected/);
  assert.match(html, /https:\/\/github\.com\/roelsroels\/laundry-window/);
  assert.match(html, /id="build-version"/);
  assert.match(html, /id="theme-switch"/);
  assert.match(html, /🇬🇧/);
  assert.doesNotMatch(html, /🇺🇸/);
});

test("only site assets live in the public web root", async () => {
  await Promise.all([
    access(new URL("html/index.html", root)),
    access(new URL("html/favicon.svg", root)),
    access(new URL("html/styles.css", root)),
    access(new URL("html/theme.js", root)),
    access(new URL("html/i18n.js", root)),
    access(new URL("html/machines.js", root)),
    access(new URL("html/app.js", root)),
    access(new URL("html/market-prices.js", root)),
    access(new URL("html/version.js", root)),
  ]);
  await assert.rejects(access(new URL("index.html", root)));
});

test("the README exposes the maintained project badge inventory", async () => {
  const readme = await readFile(new URL("README.md", root), "utf8");
  const badgeBlock = readme.slice(0, readme.indexOf("A tiny, dependency-free planner"));
  assert.match(badgeBlock, /actions\/workflows\/validate\.yml\/badge\.svg/);
  assert.match(badgeBlock, /actions\/workflows\/deploy-pages\.yml\/badge\.svg/);
  assert.match(badgeBlock, /actions\/workflows\/codeql\.yml\/badge\.svg/);
  assert.match(badgeBlock, /actions\/workflows\/links\.yml\/badge\.svg/);
  assert.match(badgeBlock, /actions\/workflows\/accessibility\.yml\/badge\.svg/);
  assert.match(badgeBlock, /github\/v\/release\/roelsroels\/laundry-window\?display_name=tag&label=release&cacheSeconds=300/);
  assert.match(badgeBlock, /github\/release-date\/roelsroels\/laundry-window/);
  assert.match(badgeBlock, /github\/last-commit\/roelsroels\/laundry-window\/main/);
  assert.match(badgeBlock, /live-Laundry%20Window/);
  assert.match(badgeBlock, /github\/license\/roelsroels\/laundry-window/);
  assert.match(badgeBlock, /machine%20profiles-10/);
  assert.match(badgeBlock, /runtime%20dependencies-none/);
  assert.match(badgeBlock, /interface-English%20%7C%20Dutch/);
  assert.match(badgeBlock, /price%20intervals-15%20minutes/);
  assert.match(badgeBlock, /github\/issues\/roelsroels\/laundry-window/);
  assert.match(badgeBlock, /contributions-welcome/);
  assert.match(badgeBlock, /security-policy/);
  assert.match(badgeBlock, /buy%20me%20a-beer/);
  assert.equal((badgeBlock.match(/\[!\[/g) || []).length, 18);
  assert.doesNotMatch(badgeBlock, /sort=semver|release-invalid/);
});

test("repository health files back the project badges", async () => {
  const [codeql, links, accessibility, lighthouse, dependabot, contributing, security, issueConfig, bugForm, machineForm, pullRequest] = await Promise.all([
    readFile(new URL(".github/workflows/codeql.yml", root), "utf8"),
    readFile(new URL(".github/workflows/links.yml", root), "utf8"),
    readFile(new URL(".github/workflows/accessibility.yml", root), "utf8"),
    readFile(new URL(".lighthouserc.json", root), "utf8"),
    readFile(new URL(".github/dependabot.yml", root), "utf8"),
    readFile(new URL("CONTRIBUTING.md", root), "utf8"),
    readFile(new URL("SECURITY.md", root), "utf8"),
    readFile(new URL(".github/ISSUE_TEMPLATE/config.yml", root), "utf8"),
    readFile(new URL(".github/ISSUE_TEMPLATE/bug_report.yml", root), "utf8"),
    readFile(new URL(".github/ISSUE_TEMPLATE/machine_profile.yml", root), "utf8"),
    readFile(new URL(".github/pull_request_template.md", root), "utf8"),
  ]);
  assert.match(codeql, /github\/codeql-action\/analyze@/);
  assert.match(links, /lycheeverse\/lychee-action@/);
  assert.match(accessibility, /@lhci\/cli@0\.15\.1/);
  assert.equal(JSON.parse(lighthouse).ci.assert.assertions["categories:accessibility"][1].minScore, 1);
  assert.match(dependabot, /package-ecosystem: github-actions/);
  assert.match(contributing, /Adding a washing machine/);
  assert.match(security, /Report a vulnerability/);
  assert.match(issueConfig, /blank_issues_enabled: false/);
  assert.match(bugForm, /Version and build/);
  assert.match(machineForm, /Complete model identifier/);
  assert.match(pullRequest, /I checked the README badges/);
});

test("the deployment stamps a visible branch and commit version", async () => {
  const version = await readFile(new URL("html/version.js", root), "utf8");
  const workflow = await readFile(new URL(".github/workflows/deploy-pages.yml", root), "utf8");
  const app = await readFile(new URL("html/app.js", root), "utf8");
  const translations = await readFile(new URL("html/i18n.js", root), "utf8");
  const changelog = await readFile(new URL("CHANGELOG.md", root), "utf8");
  const latestRelease = changelog.match(/^## \[(\d+\.\d+\.\d+)\] - \d{4}-\d{2}-\d{2}$/m)?.[1];
  assert.ok(latestRelease, "The changelog lists a versioned release");
  assert.equal(version.match(/version: "([^"]+)"/)?.[1], latestRelease);
  assert.match(version, /environment: "production"/);
  assert.match(version, /branch: "main"/);
  assert.doesNotMatch(version, /development|local/);
  assert.match(workflow, /Stamp deployed version/);
  assert.match(workflow, /GITHUB_SHA::7/);
  assert.match(workflow, /GITHUB_REF_NAME/);
  assert.match(workflow, /> html\/version\.js/);
  assert.match(workflow, /release_version=/);
  assert.match(workflow, /cache_key="\$release_version-\$short_sha"/);
  assert.match(workflow, /environment: \"production\"/);
  assert.match(workflow, /for asset in favicon\.svg theme\.js styles\.css i18n\.js machines\.js market-prices\.js version\.js app\.js/);
  assert.match(workflow, /\$asset\?v=\$cache_key/);
  assert.match(app, /LaundryBuild/);
  assert.match(app, /build-version/);
  assert.match(translations, /Version \{version\} · \{environment\} · build \{commit\} · branch \{branch\}/);
  assert.match(translations, /Versie \{version\} · \{environment\} · branch \{branch\}/);
  assert.match(app, /build\.commit \? "buildVersion" : "sourceVersion"/);
});

test("price suggestions request the selected day fresh, including before 15:00", async () => {
  await import(new URL("html/market-prices.js", root));
  const market = globalThis.LaundryMarketPrices;
  const planning = new Date(2026, 11, 31, 13, 30);
  const midnight = new Date(2027, 0, 1).getTime();
  const dates = [];
  const fetchPrices = async (url, options) => {
    const date = new URL(url).searchParams.get("date");
    dates.push(date);
    assert.equal(options.cache, "no-store");
    const start = date === "01-01-2027" ? midnight : new Date(2026, 11, 31).getTime();
    const base = Array.from({ length: 96 }, (_, index) => ({
      start: new Date(start + index * 900000).toISOString(),
      end: new Date(start + (index + 1) * 900000).toISOString(),
      price: { value: index < 12 ? "0.05" : "0.20" }
    }));
    return Response.json({ base });
  };
  const today = await market.loadPricePoints(planning, 0, fetchPrices);
  const tomorrow = await market.loadPricePoints(planning, 1, fetchPrices);
  assert.deepEqual(dates, ["31-12-2026", "01-01-2027"]);
  assert.equal(market.hasPricesForDay(today, planning, 1), false);
  assert.equal(market.hasPricesForDay(tomorrow, planning, 1), true);
  const suggestion = market.findCheapestSchedule(tomorrow, planning, 78, 1);
  assert.equal(suggestion.start, midnight + 12 * 60000);
  assert.equal(suggestion.average, 50);

  const app = await readFile(new URL("html/app.js", root), "utf8");
  assert.match(app, /loadPricePoints\(planning, dayOffset\)/);
});

test("the price feed distinguishes an unpublished day from an API failure", async () => {
  await import(new URL("html/market-prices.js", root));
  const { loadPricePoints } = globalThis.LaundryMarketPrices;
  const planning = new Date(2026, 11, 31, 12);
  assert.deepEqual(await loadPricePoints(planning, 1, async () =>
    Response.json({ code: 5, message: "no prices found for the given date" }, { status: 404 })), []);
  assert.deepEqual(await loadPricePoints(planning, 1, async () => Response.json({ base: [] })), []);
  await assert.rejects(loadPricePoints(planning, 1, async () =>
    Response.json({ message: "Not Found" }, { status: 404 })), /returned 404/);
  await assert.rejects(loadPricePoints(planning, 1, async () =>
    Response.json({}, { status: 503 })), /returned 503/);
  await assert.rejects(loadPricePoints(planning, 1, async () =>
    Response.json({ changedShape: [] })), /unexpected response/);
});

test("the market helper chooses the smartest timer value selectable right now", async () => {
  await import(new URL("html/market-prices.js", root));
  const market = globalThis.LaundryMarketPrices;
  const energyZeroPoints = market.energyZeroPricePoints({ base: [{ start: "2026-01-01T00:00:00Z", end: "2026-01-01T00:15:00Z", price: { value: "0.14509" } }] });
  assert.deepEqual(energyZeroPoints, [{ timestamp: "2026-01-01T00:00:00Z", value: 145.09 }]);
  assert.match(market.priceUrl(new Date(2026, 0, 2)), /date=02-01-2026/);
  assert.match(market.priceUrl(new Date(2026, 0, 2)), /interval=INTERVAL_QUARTER/);
  const start = new Date("2026-01-01T00:00:00Z").getTime();
  const points = Array.from({ length: 80 }, (_, index) => {
    const timestamp = new Date(start + index * 15 * 60000).toISOString();
    const hour = index / 4;
    return { timestamp, value: hour >= 4 && hour < 5 ? "10" : "100" };
  });

  const best = market.findCheapestSchedule(points, new Date(start), 60);
  assert.equal(best.delayHours, 5);
  assert.equal(best.start, new Date("2026-01-01T04:00:00Z").getTime());
  assert.equal(best.end, new Date("2026-01-01T05:00:00Z").getTime());
  assert.equal(best.average, 10);
  assert.equal(market.findCheapestSchedule(points.slice(0, 4), new Date(start), 60), null);

  const localPlanning = new Date(2026, 0, 1, 13, 39);
  const localStart = new Date(2026, 0, 1, 0, 0).getTime();
  const dayPoints = Array.from({ length: 192 }, (_, index) => {
    const time = new Date(localStart + index * 15 * 60000);
    const day = time.getDate() === localPlanning.getDate() ? 0 : 1;
    const decimalHour = time.getHours() + time.getMinutes() / 60;
    let value = 100;
    if (day === 0 && decimalHour >= 12 && decimalHour < 15.75) value = decimalHour >= 14 && decimalHour < 14.25 ? -8 : 2;
    if (day === 1 && decimalHour >= 3 && decimalHour < 5) value = 10;
    return { timestamp: time.toISOString(), value };
  });
  const lowToday = market.findLowPriceWindow(dayPoints, localPlanning, 0);
  assert.equal(lowToday.start, new Date(2026, 0, 1, 12, 0).getTime());
  assert.equal(lowToday.end, new Date(2026, 0, 1, 15, 45).getTime());
  const todayBest = market.findCheapestSchedule(dayPoints, localPlanning, 78, 0);
  const tomorrowBest = market.findCheapestSchedule(dayPoints, localPlanning, 78, 1);
  assert.equal(todayBest.delayHours, 0);
  assert.equal(todayBest.start, localPlanning.getTime());
  assert.equal(todayBest.end, localPlanning.getTime() + 78 * 60000);
  assert.equal(new Date(todayBest.start).getDate(), 1);
  assert.equal(new Date(tomorrowBest.start).getDate(), 2);
  assert.equal(market.hasPricesForDay(dayPoints, localPlanning, 1), true);
  assert.equal(market.isPastTodayWindow(lowToday, new Date(2026, 0, 1, 22, 1), 0), true);
  assert.equal(market.isPastTodayWindow(lowToday, new Date(2026, 0, 1, 13, 0), 0), false);
  assert.equal(market.isPastTodayWindow(lowToday, new Date(2026, 0, 1, 22, 1), 1), false);
  assert.equal(market.latestSafeStart(new Date(2026, 0, 1, 15, 45), 78, 15), new Date(2026, 0, 1, 14, 12).getTime());

  const boschPointsStart = new Date(2026, 0, 1, 10, 0).getTime();
  const boschPoints = Array.from({ length: 120 }, (_, index) => ({
    timestamp: new Date(boschPointsStart + index * 15 * 60000).toISOString(),
    value: index >= 10 && index < 20 ? 5 : 50
  }));
  const boschBest = market.findCheapestSchedule(boschPoints, new Date(boschPointsStart), 150, 0, { min: 1, max: 24 });
  assert.equal(boschBest.delayHours, 5);
  assert.equal(boschBest.start, boschPointsStart + 150 * 60000);
  assert.equal(market.findCheapestSchedule(boschPoints, new Date(boschPointsStart), 150, 0, { min: 1, max: 2 }).delayHours, 0);

  const startDelay = market.scheduleForTimer(new Date(boschPointsStart), 75, 2, { mode: "start" });
  assert.equal(startDelay.start, boschPointsStart + 2 * 3600000);
  assert.equal(startDelay.end, boschPointsStart + (2 * 60 + 75) * 60000);
  const endDelay = market.scheduleForTimer(new Date(boschPointsStart), 75, 2, { mode: "end" });
  assert.equal(endDelay.start, boschPointsStart + 45 * 60000);
  assert.equal(endDelay.end, boschPointsStart + 2 * 3600000);
  assert.deepEqual(market.timerChoices({ min: 0.5, max: 2, step: 0.5 }), [0.5, 1, 1.5, 2]);
  assert.deepEqual(market.timerChoices({ min: 0.5, max: 3, choices: [0.5, 1, 1.5, 2, 3] }, true), [0, 0.5, 1, 1.5, 2, 3]);

  const fullFitPlanning = new Date("2026-01-01T00:00:00Z");
  const fullFitStart = fullFitPlanning.getTime();
  const fullFitPoints = Array.from({ length: 96 }, (_, index) => {
    const timestamp = fullFitStart + index * 15 * 60000;
    const decimalHour = index / 4;
    return { timestamp: new Date(timestamp).toISOString(), value: decimalHour >= 13.75 && decimalHour < 15 ? 1 : 20 };
  });
  const preferredWindow = { start: fullFitStart + 12.5 * 3600000, end: fullFitStart + 14.75 * 3600000, marginMinutes: 0 };
  const rawCheapest = market.findCheapestSchedule(fullFitPoints, fullFitPlanning, 75, 0, { min: 1, max: 24 });
  const fullFitCheapest = market.findCheapestSchedule(fullFitPoints, fullFitPlanning, 75, 0, { min: 1, max: 24 }, preferredWindow);
  assert.equal(rawCheapest.delayHours, 15, "the raw cheapest cycle may extend beyond the low-price band");
  assert.equal(fullFitCheapest.delayHours, 14, "a complete selectable fit must beat a cheaper partial fit");
  assert.equal(fullFitCheapest.start, fullFitStart + 12.75 * 3600000);
  assert.equal(fullFitCheapest.end, fullFitStart + 14 * 3600000);

  const screenshotPlanning = new Date(2026, 7, 22, 10, 36);
  const screenshotDayStart = new Date(2026, 7, 22, 0, 0).getTime();
  const screenshotWindow = {
    start: new Date(2026, 7, 22, 11, 30).getTime(),
    end: new Date(2026, 7, 22, 17, 30).getTime(),
    marginMinutes: 0
  };
  const screenshotPoints = Array.from({ length: 96 }, (_, index) => {
    const timestamp = screenshotDayStart + index * 15 * 60000;
    const hour = new Date(timestamp).getHours() + new Date(timestamp).getMinutes() / 60;
    return { timestamp: new Date(timestamp).toISOString(), value: hour >= 13 && hour < 16 ? 1 : 20 };
  });
  const samsungTimer = { min: 3, max: 19, step: 1, mode: "end" };
  const screenshotChoice = market.findCheapestSchedule(screenshotPoints, screenshotPlanning, 133, 0, samsungTimer, screenshotWindow);
  assert.equal(screenshotChoice.delayHours, 4, "the Samsung recommendation must be selectable immediately");
  assert.equal(screenshotChoice.start, new Date(2026, 7, 22, 12, 23).getTime());
  assert.equal(screenshotChoice.end, new Date(2026, 7, 22, 14, 36).getTime());
  assert.equal("activationTime" in screenshotChoice, false);

  const startTimerPlanning = new Date(2026, 7, 22, 10, 18);
  const startTimerChoice = market.findCheapestSchedule(screenshotPoints, startTimerPlanning, 20, 0, { min: 0.5, max: 20, step: 0.5, mode: "start" }, screenshotWindow);
  assert.equal(startTimerChoice.delayHours, 1.5, "start-delay profiles must also return a value selectable immediately");
  assert.equal(startTimerChoice.start, new Date(2026, 7, 22, 11, 48).getTime());
  assert.equal(startTimerChoice.end, new Date(2026, 7, 22, 12, 8).getTime());

  const durationAwarePlanning = new Date(2026, 10, 12, 9, 29);
  const durationAwareDayStart = new Date(2026, 10, 12, 0, 0).getTime();
  const durationAwarePoints = Array.from({ length: 96 }, (_, index) => {
    const timestamp = durationAwareDayStart + index * 15 * 60000;
    const time = new Date(timestamp);
    const decimalHour = time.getHours() + time.getMinutes() / 60;
    let value = 220;
    if (decimalHour >= 13 && decimalHour < 14.5) value = 165;
    if (decimalHour === 22.75 || decimalHour === 23.75) value = 140;
    return { timestamp: time.toISOString(), value };
  });
  const isolatedMinimumWindow = market.findLowPriceWindow(durationAwarePoints, durationAwarePlanning, 0);
  assert.equal(isolatedMinimumWindow.start, new Date(2026, 10, 12, 22, 45).getTime(), "the legacy threshold sees only the first isolated minimum");
  assert.equal(isolatedMinimumWindow.end, new Date(2026, 10, 12, 23, 0).getTime());
  const idealDurationAwareSchedule = market.findCheapestDaySchedule(durationAwarePoints, durationAwarePlanning, 78, 0);
  assert.equal(idealDurationAwareSchedule.start, new Date(2026, 10, 12, 13, 0).getTime(), "the unrestricted day reference must also price the complete programme");
  assert.equal(idealDurationAwareSchedule.end, new Date(2026, 10, 12, 14, 18).getTime());
  const durationAwareChoice = market.findCheapestSchedule(durationAwarePoints, durationAwarePlanning, 78, 0, samsungTimer);
  assert.equal(durationAwareChoice.delayHours, 5, "the complete-cycle average must beat a later isolated cheap quarter");
  assert.equal(durationAwareChoice.start, new Date(2026, 10, 12, 13, 11).getTime());
  assert.equal(durationAwareChoice.end, new Date(2026, 10, 12, 14, 29).getTime());
  const durationAwareWindow = market.priceWindowForSchedule(durationAwarePoints, durationAwareChoice);
  assert.equal(durationAwareWindow.start, new Date(2026, 10, 12, 13, 0).getTime());
  assert.equal(durationAwareWindow.end, new Date(2026, 10, 12, 14, 30).getTime());
  const durationAwareWindowWithMargin = market.priceWindowForSchedule(durationAwarePoints, durationAwareChoice, 15);
  assert.equal(durationAwareWindowWithMargin.start, new Date(2026, 10, 12, 12, 45).getTime());
  assert.equal(durationAwareWindowWithMargin.end, new Date(2026, 10, 12, 14, 45).getTime());

  assert.equal(market.findWaitSchedule, undefined);
  assert.equal(market.findCheapestWaitSchedule, undefined);
  assert.equal(market.choosePracticalSchedule, undefined);

  const horizonPlanning = new Date(2026, 9, 23, 15, 14);
  const horizonDayStart = new Date(2026, 9, 23, 0, 0).getTime();
  const horizonPoints = Array.from({ length: 192 }, (_, index) => ({
    timestamp: new Date(horizonDayStart + index * 15 * 60000).toISOString(),
    value: 20
  }));
  const horizonWindow = {
    start: new Date(2026, 9, 24, 12, 15).getTime(),
    end: new Date(2026, 9, 24, 15, 45).getTime(),
    marginMinutes: 0
  };
  const unreachableChoice = market.findCheapestSchedule(horizonPoints, horizonPlanning, 78, 1, samsungTimer, horizonWindow);
  assert.equal(unreachableChoice, null, "a 0%-overlap fallback must never be presented as a market recommendation");
  const endTimerHorizon = market.timerHorizonBlock(horizonPlanning, 78, samsungTimer, horizonWindow);
  assert.equal(endTimerHorizon.maxHours, 19);
  assert.equal(endTimerHorizon.targetStart, new Date(2026, 9, 24, 12, 15).getTime());
  assert.equal(endTimerHorizon.targetEnd, new Date(2026, 9, 24, 13, 33).getTime());
  assert.equal(endTimerHorizon.earliestSetup, new Date(2026, 9, 23, 18, 33).getTime());
  assert.equal(market.timerHorizonBlock(new Date(2026, 9, 23, 19, 0), 78, samsungTimer, horizonWindow), null, "the horizon warning must disappear once the maximum timer can reach the band");

  const startTimerHorizon = market.timerHorizonBlock(horizonPlanning, 20, { min: 1, max: 19, step: 1, mode: "start" }, horizonWindow);
  assert.equal(startTimerHorizon.earliestSetup, new Date(2026, 9, 23, 17, 15).getTime(), "start-delay machines are limited by the desired start rather than completion");

  const schedule = { start, end: start + 60 * 60000 };
  assert.deepEqual(market.timelineCoverage(schedule, start, schedule.end, 60), { beforePercent: 0, afterPercent: 0 });
  assert.deepEqual(market.timelineCoverage(schedule, start, schedule.end - 15 * 60000, 60), { beforePercent: 0, afterPercent: 25 });
  assert.deepEqual(market.timelineCoverage(schedule, start + 15 * 60000, schedule.end, 60), { beforePercent: 25, afterPercent: 0 });
});

test("repository screenshots are present", async () => {
  await Promise.all([
    access(new URL("screenshots/laundry-window-desktop.png", root)),
    access(new URL("screenshots/laundry-window-mobile.png", root)),
  ]);
});

test("ten isolated washing-machine profiles are present", async () => {
  globalThis.window = globalThis;
  await import(new URL("html/machines.js", root));
  const machines = globalThis.LaundryMachines;
  assert.equal(machines.length, 10);
  assert.deepEqual(machines.map((machine) => machine.id), [
    "samsung-wf-y4bk-b4bk",
    "bosch-wae284a7nl-12",
    "hisense-wf3s8043bw3-blx",
    "aeg-lf628600",
    "samsung-ww11dg5b25ab",
    "haier-hw80-bp14929a-s",
    "inventum-vwm8010w-vwm8030b",
    "beko-bm3wft31041w",
    "bosch-wan2827dnl",
    "siemens-wg44j2a9nl"
  ]);
  assert.equal(machines.find((machine) => machine.id === "aeg-lf628600").timerRange.mode, "start");
  assert.equal(machines.find((machine) => machine.id === "inventum-vwm8010w-vwm8030b").timerRange.mode, "start");
  assert.equal(machines.find((machine) => machine.id === "haier-hw80-bp14929a-s").timerRange.step, 0.5);
  assert.equal(machines.find((machine) => machine.id === "aeg-lf628600").programs.find((item) => item.id === "20-min-3kg").minutes, 20);
  assert.equal(machines.find((machine) => machine.id === "hisense-wf3s8043bw3-blx").programs.find((item) => item.id === "power-wash-49").minutes, 49);
  assert.equal(machines.find((machine) => machine.id === "samsung-ww11dg5b25ab").programs.find((item) => item.id === "super-speed-39").minutes, 39);
  assert.equal(machines.find((machine) => machine.id === "beko-bm3wft31041w").programs.find((item) => item.id === "xpress-30").minutes, 28);

  const script = await readFile(new URL("html/machines.js", root), "utf8");
  const expected = {
    cotton: 133,
    synthetics: 105,
    jeans: 77,
    bedding: 100,
    dark: 78,
    daily: 66,
    drum: 104,
    baby: 142,
    sports: 72,
    hand: 30,
    wool: 38,
  };
  const originalSamsung = machines.find((machine) => machine.id === "samsung-wf-y4bk-b4bk");
  for (const [id, minutes] of Object.entries(expected)) assert.equal(originalSamsung.programs.find((item) => item.id === id).minutes, minutes);
  const boschExpected = {
    "cotton-20": 150,
    "cotton-30": 150,
    "cotton-40": 150,
    "cotton-60": 165,
    "cotton-90": 165,
    "easy-care-40": 105,
    "quick-mix-40": 75,
    "delicates-30": 45,
    "wool-30": 45,
    "super-quick-15": 15,
  };
  const originalBosch = machines.find((machine) => machine.id === "bosch-wae284a7nl-12");
  for (const [id, minutes] of Object.entries(boschExpected)) assert.equal(originalBosch.programs.find((item) => item.id === id).minutes, minutes);
  assert.match(script, /timerRange: \{ min: 3, max: 19, step: 1, mode: "end" \}/);
  assert.match(script, /timerRange: \{ min: 0\.5, max: 20, mode: "start"/);
  assert.match(script, /defaultProgram: "dark"/);
  assert.match(script, /defaultProgram: "cotton-40"/);
  const app = await readFile(new URL("html/app.js", root), "utf8");
  assert.match(app, /washer-machine-profile/);
  assert.match(app, /washer-preferred-programs/);
  assert.match(app, /washer-program-overrides-v2/);
  assert.match(app, /shouldReoptimise/);
  assert.match(app, /safetyTitle/);
  assert.match(app, /marketPrices\.timelineCoverage/);
  assert.match(app, /marketPrices\.latestSafeStart/);
  assert.match(app, /marketPrices\.scheduleForTimer/);
  assert.doesNotMatch(app, /findWaitSchedule|findCheapestWaitSchedule|choosePracticalSchedule/);
  assert.doesNotMatch(app, /wait-box|summary-setting|instructionWait/);
  assert.match(app, /marketPrices\.isPastTodayWindow/);
  assert.match(app, /delayHours === 0/);
  assert.match(app, /instructionNow/);
  assert.match(app, /--outside-before/);
  assert.match(app, /--inside-until/);
});

test("the interface supports remembered English and Dutch translations", async () => {
  const script = await readFile(new URL("html/i18n.js", root), "utf8");
  assert.match(script, /laundry-language/);
  assert.match(script, /Set the time/);
  assert.match(script, /Stel de tijd in/);
  assert.match(script, /marketWindow/);
  assert.match(script, /exact 15-minute market intervals/);
  assert.match(script, /exacte marktkwartieren/);
  assert.match(script, /raw wholesale market price/);
  assert.match(script, /kale beursprijs/);
  assert.match(script, /Publication times vary/);
  assert.match(script, /Het publicatiemoment wisselt/);
  assert.doesNotMatch(script, /15:00/);
  assert.match(script, /No cheap window left today/);
  assert.match(script, /Geen goedkoop venster meer vandaag/);
  assert.match(script, /Find the best value to set now/);
  assert.match(script, /Vind de beste waarde om nu in te stellen/);
  assert.match(script, /Set it now · complete fit/);
  assert.match(script, /Stel nu in · past volledig/);
  assert.doesNotMatch(script, /Wait until|Wacht tot|instructionWait|waitTitle|waitBenefit/);
  assert.match(script, /Ten model profiles/);
  assert.match(script, /Tien modelprofielen/);
  assert.match(script, /https:\/\/www\.energyzero\.nl\/actuele-prijzen/);
  assert.doesNotMatch(script, /consumenten\.energyzero\.nl/);
});

test("the interface follows the system theme and remembers a manual override", async () => {
  const theme = await readFile(new URL("html/theme.js", root), "utf8");
  const styles = await readFile(new URL("html/styles.css", root), "utf8");
  const app = await readFile(new URL("html/app.js", root), "utf8");
  const translations = await readFile(new URL("html/i18n.js", root), "utf8");
  assert.match(theme, /prefers-color-scheme: dark/);
  assert.match(theme, /laundry-theme/);
  assert.match(theme, /saved === "light" \|\| saved === "dark"/);
  assert.match(theme, /systemTheme\.addEventListener\("change"/);
  assert.match(styles, /:root\[data-theme="dark"\]/);
  assert.match(styles, /\.theme-switch/);
  assert.match(app, /theme\.onChange\(updateThemeSwitch\)/);
  assert.match(app, /aria-pressed/);
  assert.match(translations, /Switch to dark mode/);
  assert.match(translations, /Schakel donkere modus in/);
});

test("the nginx example includes safe static defaults", async () => {
  const config = await readFile(new URL("nginx/laundry-window.conf.example", root), "utf8");
  assert.match(config, /root \/var\/www\/laundry-window\/html;/);
  assert.match(config, /autoindex off;/);
  assert.match(config, /location ~ \/\\\./);
  assert.match(config, /try_files \$uri \$uri\/ \/index\.html/);
  assert.match(config, /X-Content-Type-Options/);
  assert.match(config, /Content-Security-Policy/);
  assert.match(config, /script-src 'self';/);
  assert.match(config, /style-src 'self' 'unsafe-inline';/);
  assert.match(config, /font-src 'self';/);
  assert.match(config, /connect-src https:\/\/public\.api\.energyzero\.nl/);
  assert.doesNotMatch(config, /cdnjs\.buymeacoffee\.com|fonts\.googleapis\.com|fonts\.gstatic\.com/);
});
