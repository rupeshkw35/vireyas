import { expect, test } from "@playwright/test";
import { shiftDate, today, toQuery } from "../lib/stay";

const pages = [
  "/",
  "/about",
  "/amenities",
  "/rooms",
  "/rooms/garden-room",
  "/rooms/ocean-suite",
  "/rooms/pool-villa",
  "/rooms/cliff-residence",
  "/dining",
  "/wellness",
  "/services",
  "/services/private-dining",
  "/services/airport-transfers",
  "/services/weddings",
  "/experiences",
  "/experiences/balinese-kitchen",
  "/experiences/morning-yoga",
  "/experiences/sunset-sail",
  "/gallery",
  "/offers",
  "/blog",
  "/blog/a-day-in-uluwatu",
  "/blog/at-the-sambal-table",
  "/blog/morning-rituals",
  "/faqs",
  "/testimonials",
  "/booking",
  "/contact",
];

for (const width of [390, 1440]) {
  test("All 28 pages at " + width + "px", async ({ page }) => {
    const broken: string[] = [];
    const links = new Set<string>();
    const titles = new Set<string>();
    page.on("pageerror", (e) => broken.push(e.message));
    page.on("response", (r) => {
      if (r.status() >= 400) broken.push(r.url());
    });
    await page.setViewportSize({ width, height: 850 });
    for (const url of pages) {
      const response = await page.goto(url);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("h1")).toBeVisible();
      await page.evaluate(() => document.fonts.ready);
      titles.add(await page.title());
      expect(await page.evaluate(() => document.documentElement.scrollWidth), url).toBe(width);
      const hrefs = await page
        .locator("a[href^='/']")
        .evaluateAll((nodes) => nodes.map((n) => (n as HTMLAnchorElement).pathname));
      hrefs.forEach((href) => links.add(href));
      const missing = await page.evaluate(async () => {
        const images = [...document.images];
        await Promise.all(
          images.map((img) => {
            img.loading = "eager";
            return img.decode().catch(() => null);
          }),
        );
        return images.filter((img) => img.naturalWidth === 0).map((img) => img.src);
      });
      broken.push(...missing);
    }
    expect(titles.size).toBe(28);
    expect([...links].sort()).toEqual([...pages].sort());
    expect(broken).toEqual([]);
  });
}

for (const width of [390, 1280]) {
  test("Sticky navigation and blog reading at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    const header = page.getByRole("banner");
    await expect(header).toHaveCSS("border-bottom-width", "0px");
    await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    const blog = page.getByRole("region", { name: "Blog", exact: true });
    await blog.evaluate((node) => node.scrollIntoView({ behavior: "instant" }));
    await expect(header).toHaveCSS("background-color", "rgb(24, 62, 54)");
    await expect(header).toHaveCSS("border-bottom-width", "0px");
    expect((await header.boundingBox())?.y).toBe(0);
    await expect(blog.getByRole("link", { name: /Read article/ })).toHaveCount(3);
    await blog.getByRole("link", { name: /At the sambal table/ }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("At the sambal table");
    await expect(page.getByRole("article").getByRole("heading", { level: 2 })).toHaveCount(5);
    await expect(page.getByRole("article").locator("figcaption")).toBeVisible();
    const related = page.getByRole("region", { name: "Related posts" });
    await related.getByRole("link", { name: /A slow day in Uluwatu/ }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("A slow day in Uluwatu");
    await page.evaluate(() => window.scrollTo({ top: 600, behavior: "instant" }));
    if (width === 390) await page.getByLabel("Open navigation").click();
    await header.getByRole("link", { name: "Blog" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The Vireya Blog");
    await expect(header).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    await page.getByRole("link", { name: /The first hour of the day/ }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("The first hour of the day");
    await page.getByRole("link", { name: "Back to blog" }).click();
    await expect(page).toHaveURL(/\/blog$/);
  });
}

test("Contact shortcut, shared reservations details and Lestow credit", async ({ page }) => {
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    if (width === 390) await page.getByLabel("Open navigation").click();
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link", { name: "Wellness" })).toHaveCount(0);
    await expect(nav.getByRole("link")).toHaveText(["Dining", "Gallery", "Blog", "Contact"]);
    await nav.getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    const footer = page.getByRole("contentinfo");
    for (const container of [page.locator("address"), footer]) {
      await expect(container).toContainText("1840 Palm Cove Lane, Miami Beach, FL 33139, USA");
      await expect(container.getByRole("link", { name: "info@xyz.com" })).toHaveAttribute(
        "href",
        "mailto:info@xyz.com",
      );
      await expect(container.getByRole("link", { name: "+1 000-000-000" })).toHaveAttribute(
        "href",
        "tel:+1000000000",
      );
    }
    const credit = footer.getByRole("link", { name: "Lestow" });
    await expect(credit).toHaveAttribute("href", "https://lestow.com/");
    await expect(credit).toHaveAttribute("target", "_blank");
  }
});

test("Mobile navigation, gallery, FAQ and enquiries", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "Next slide" }).click();
  await expect(page.locator("h1")).toContainText("Wake to the Ocean");
  await page.getByLabel("Open navigation").click();
  await page.locator("#main-nav").getByText("Gallery").click();
  await expect(page.getByRole("heading", { name: "Gallery", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Dining", exact: true }).click();
  await expect(page.locator(".gallery-grid button")).toHaveCount(4);
  await page.locator(".gallery-grid button").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("figcaption")).toContainText("2 / 4");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.locator("footer").getByText("FAQs").click();
  await expect(page.getByRole("heading", { name: "Frequently Asked Questions" })).toBeVisible();
  await page.locator("summary:visible").first().click();
  await expect(page.locator("details[open]:visible p")).toBeVisible();
  await page.goto("/services/private-dining");
  await page.getByText("Enquire now").click();
  await expect(page.locator("select")).toHaveValue("Private Dining");
  await page.getByLabel("Full name").fill("Test Guest");
  await page.getByLabel("Email address").fill("guest@example.org");
  await page.getByLabel("Message", { exact: true }).fill("A table for two please.");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("heading", { name: "Message received" })).toBeVisible();
});

test("Calendar to reservation with a long stay and child", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Check-in/i }).click();
  await page.getByRole("button", { name: "Next month" }).click();
  await page.locator(".calendar-days button").nth(4).click();
  await page.locator(".calendar-days button").nth(9).click();
  await page.getByRole("button", { name: /Guests 2 Adults/i }).click();
  await page.getByLabel("More children").click();
  await page.getByRole("button", { name: "Done" }).click();
  await page.getByRole("button", { name: "Check Availability" }).click();
  await expect(page.locator(".result")).toHaveCount(2);
  await page.getByText("Select room").first().click();
  await expect(page.locator(".summary")).toContainText("15%");
  await expect(page.locator(".summary")).toContainText("$1679");
  await page.getByLabel("Full name").fill("Test Guest");
  await page.getByLabel("Email address").fill("guest@example.org");
  await page.getByText("Confirm reservation").click();
  await expect(page.getByText("Reservation confirmed")).toBeVisible();
  await expect(page.locator(".notice strong")).toHaveText(/^VR-[A-F0-9]{8}$/);
});

test("Capacity, concurrent requests and same-day turnover", async ({ request }) => {
  const stay = {
    arrival: shiftDate(today(), 120),
    departure: shiftDate(today(), 122),
    adults: 5,
    children: 1,
  };
  const data = {
    ...stay,
    room: "cliff-residence",
    kind: "booking",
    name: "Test Guest",
    email: "guest@example.org",
  };
  const results = await Promise.all([1, 2, 3].map(() => request.post("/api/requests", { data })));
  expect(results.map((r) => r.status()).sort()).toEqual([201, 201, 409]);
  const sold = await request.get("/api/availability?" + toQuery(stay));
  expect((await sold.json()).rooms).toEqual([]);
  const overlaps = await request.get(
    "/api/availability?" +
      toQuery({
        ...stay,
        arrival: shiftDate(stay.arrival, -2),
        departure: shiftDate(stay.departure, 1),
      }),
  );
  expect((await overlaps.json()).rooms).toEqual([]);
  const inside = await request.get(
    "/api/availability?" + toQuery({ ...stay, arrival: shiftDate(stay.arrival, 1) }),
  );
  expect((await inside.json()).rooms).toEqual([]);
  const after = await request.get(
    "/api/availability?" +
      toQuery({ ...stay, arrival: stay.departure, departure: shiftDate(stay.departure, 1) }),
  );
  expect((await after.json()).rooms).toEqual(["cliff-residence"]);
  const invalid = await request.post("/api/requests", { data: { ...data, adults: 7 } });
  expect(invalid.status()).toBe(400);
  const invalidDate = await request.post("/api/requests", {
    data: { ...data, departure: stay.arrival },
  });
  expect(invalidDate.status()).toBe(400);
});
