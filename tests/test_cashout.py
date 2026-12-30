"""Run with python tests/test_cashout.py after installing Playwright and Chromium."""
import json
import shutil
import unittest
from decimal import Decimal
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class CashOut(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.runtime = sync_playwright().start()
        cls.browser = cls.runtime.chromium.launch(executable_path=shutil.which("chromium"))

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.runtime.stop()

    def setUp(self):
        self.page = self.browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        self.page.set_default_timeout(3000)
        self.addCleanup(self.page.close)
        # Serve only local assets, with sync and email disabled.
        self.page.route("**/*", lambda route: route.abort())
        for name in ("index.html", "ledger.css", "roasts.js", "roast-bank.html"):
            self.page.route("http://localhost/" + name,
                            lambda route: route.fulfill(path=ROOT / route.request.url.split("/")[-1]))
        self.page.route("http://localhost/config.js", lambda route: route.fulfill(
            content_type="application/javascript", body="window.POKER_CONFIG = {};"))

    def load_game(self, counts, issued, **extra):
        game = {
            "players": [{"id": str(i), "name": f"Player {i}"} for i in range(len(counts))],
            "buyins": [{"playerId": str(i), "chips": n} for i, n in enumerate(issued)],
            "finalChips": dict(enumerate(counts)),
            **extra,
        }
        data = json.dumps({"current": game})
        self.page.add_init_script(f"localStorage.setItem('poker_online_v1_local-default', {json.dumps(data)})")
        self.page.goto("http://localhost/index.html")
        self.page.click("[data-tab=settle]")

    def assert_balanced(self):
        page = self.page
        self.assertIn("Balanced", page.inner_text("#reconciliation-banner"))
        self.assertFalse(page.is_visible("#distribute-diff-chk"))
        self.assertTrue(page.is_visible("#transfers-container"))
        self.assertNotIn("residual", page.inner_text("#transfers-container"))
        amounts = page.locator("[data-end-pl]").all_text_contents()
        self.assertEqual(sum(Decimal(v.replace("$", "")) for v in amounts), 0)

    def test_half_cents_and_actual_discrepancies(self):
        self.load_game([655, 2005, 1255, 50, 18, 17, 4000], [1000] * 6 + [2000])
        page = self.page
        self.assert_balanced()
        self.assertIn("8,000 / 8,000", page.inner_text("#cashout-total"))
        self.assertIn("$40.00", page.inner_text("#cashout-total"))
        page.click("#toggle-preview-btn")
        self.assertIn("rounding", page.inner_text("#summary-text-preview"))
        last = page.locator("[data-end-chips]").last
        last.fill("")
        self.assertIn("4,000 / 8,000", page.inner_text("#cashout-total"))
        self.assertFalse(page.is_visible("#transfers-container"))
        for value in ("3999", "4001"):
            last.fill(value)
            self.assertTrue(page.is_visible("#distribute-diff-chk"))
            self.assertFalse(page.is_visible("#transfers-container"))
            page.check("#distribute-diff-chk")
            self.assertTrue(page.is_visible("#transfers-container"))
        last.fill("4000")
        self.assert_balanced()

    def test_zero_defaults_tap_replacement_and_pinned_remainder(self):
        self.load_game([None] * 10, [1000] * 10)
        page = self.page
        page.set_viewport_size({"width": 360, "height": 480})
        counts = page.locator("[data-end-chips]")
        self.assertEqual(counts.evaluate_all("inputs => inputs.map(i => i.value)"), ["0"] * 10)
        self.assertEqual(page.locator("#fill-zeros-btn").count(), 0)
        self.assertEqual(page.inner_text("#remaining-chips"), "10,000 chips remaining")
        counts.first.tap()
        page.keyboard.type("2500")
        self.assertEqual(counts.first.input_value(), "2500")
        self.assertEqual(page.inner_text("#remaining-chips"), "7,500 chips remaining")
        counts.first.tap()
        page.keyboard.type("5500")
        self.assertEqual(counts.first.input_value(), "5500")
        page.keyboard.press("Enter")
        self.assertTrue(counts.nth(1).evaluate("e => e === document.activeElement"))
        page.keyboard.press("Backspace")
        page.keyboard.press("Enter")
        self.assertEqual(counts.nth(1).input_value(), "0")
        counts.last.tap()
        page.keyboard.type("4500")
        self.assertEqual(page.inner_text("#remaining-chips"), "0 chips remaining")
        box = page.locator("#cashout-total").bounding_box()
        self.assertGreaterEqual(box["y"], 0)
        self.assertLessEqual(box["y"] + box["height"], counts.last.bounding_box()["y"])
        self.assert_balanced()
        counts.last.fill("4505")
        self.assertEqual(page.inner_text("#remaining-chips"), "5 extra chips")
        self.assertFalse(page.is_visible("#transfers-container"))
        page.click("#clear-counts-btn")
        page.click("#confirm-ok-btn")
        self.assertEqual(page.inner_text("#remaining-chips"), "10,000 chips remaining")
        page.click("[data-tab=table]")
        self.assertFalse(page.is_visible("#cashout-total"))

    def test_browse_roast_bank(self):
        page = self.page
        page.goto("http://localhost/roast-bank.html")
        self.assertEqual(page.locator("article").count(), 600)
        page.select_option("#language", "bollywood")
        self.assertEqual(page.locator("article").count(), 176)
        page.fill("input", "Sholay")
        self.assertGreater(page.locator("article").count(), 1)
        self.assertIn("Kitne aadmi the?", page.inner_text("main"))
        self.assertNotIn("{lenders}", page.inner_text("main"))
        page.select_option("#language", "ott")
        for show, line in [("Mirzapur", "Shuru majboori"), ("Panchayat", "Binod"),
                           ("Gangs of Wassepur", "Tumse na ho payega")]:
            page.fill("input", show)
            self.assertIn(line, page.inner_text("main"))
        page.fill("input", "")
        page.select_option("#language", "hi")
        self.assertEqual(page.locator("article").count(), 180)
        page.select_option("#category", "repeat")
        page.fill("input", "part 7")
        self.assertEqual(page.locator("article").count(), 1)
        self.assertIn("Bhai Last Baar", page.inner_text("article"))

    def test_damage_report_stays_with_saved_results(self):
        self.load_game([1800, 500, 1000, 700], [1000] * 4,
                       loans=[{"fromId": "0", "toId": "1", "chips": 500}])
        page = self.page
        page.set_viewport_size({"width": 320, "height": 650})
        page.click("#damage-report summary")
        titles = page.locator(".award > strong")
        before = titles.all_text_contents()
        self.assertEqual(len(set(before)), 4)
        self.assertIn("✈️ Vijay Mallya of Poker", before)
        payments = page.inner_text("#transfers-container")
        page.click("#shuffle-roasts")
        self.assertTrue(set(before).isdisjoint(titles.all_text_contents()))
        page.select_option("#roast-language", "ott")
        self.assertEqual(page.locator(".film-credit").count(), 4)
        self.assertIn("Poker twist", page.input_value("#roast-text"))
        filmi = titles.all_text_contents()
        page.click("#shuffle-roasts")
        self.assertTrue(set(filmi).isdisjoint(titles.all_text_contents()))
        chosen = titles.all_text_contents()
        self.assertEqual(payments, page.inner_text("#transfers-container"))
        self.assertTrue(page.evaluate("document.body.scrollWidth <= innerWidth"))
        self.assertTrue(all(t in page.input_value("#roast-text") for t in chosen))
        page.click("#toggle-preview-btn")
        self.assertTrue(all(t not in page.inner_text("#summary-text-preview") for t in chosen))
        page.click("#menu-btn")
        page.click("#save-history-btn")
        page.click("#new-game-btn")
        page.click("#confirm-ok-btn")
        page.click("#deal-btn")
        page.click("#cash-out")
        self.assertFalse(page.is_visible("#damage-report"))
        page.locator("[data-end-chips]").first.fill("4000")
        page.click("#damage-report summary")
        self.assertTrue(set(chosen).isdisjoint(titles.all_text_contents()))
        page.click("[data-tab=history]")
        page.click("[data-open-history]")
        self.assertEqual(chosen, titles.all_text_contents())
        self.assertEqual(page.input_value("#roast-language"), "ott")
        page.click("#menu-btn")
        page.click("#toggle-readonly-preview")
        self.assertFalse(page.is_visible("#shuffle-roasts"))

    def test_fractional_rate_loans_and_expenses(self):
        self.load_game([0, 2, 7, 3], [3] * 4,
                       settings={"chipsPerSet": 3, "centsPerSet": 100, "currency": "$"},
                       loans=[{"fromId": "0", "toId": "1", "chips": 1}],
                       expenses=[{"title": "Pizza", "paidById": "1", "amountCents": 401,
                                  "splitBetween": ["0", "1", "2", "3"]}])
        self.assert_balanced()
        self.page.click("#settle-mode-separate")
        self.assert_balanced()


if __name__ == "__main__":
    unittest.main()
