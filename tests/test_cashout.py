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
        self.page = self.browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True)
        self.page.set_default_timeout(3000)
        self.addCleanup(self.page.close)
        # Serve only local assets, with sync and email disabled.
        self.page.route("**/*", lambda route: route.abort())
        for name in ("index.html", "ledger.css"):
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
