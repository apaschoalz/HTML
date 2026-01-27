from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context(
        viewport={'width': 375, 'height': 667}, # Mobile viewport
        user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 12_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148'
    )
    page = context.new_page()

    # Go to Home
    print("Navigating to Home...")
    page.goto("http://localhost:5173")
    page.wait_for_selector("text=Baixinho Lanches")
    print("Home loaded.")
    page.screenshot(path="verification/home.png")

    # Add item
    print("Adding item to cart...")
    # Find the button to add "X-Salada"
    # The structure is somewhat generic, so I'll click the first "plus" button inside the product list
    # Or specifically find X-Salada container
    page.click("text=X-Salada >> .. >> button")

    # Go to Cart
    print("Navigating to Cart...")
    # Click on the floating action button (if verified) or just navigate via URL or nav bar
    # Nav bar "Cart" is not explicit, but header has a bag icon if count > 0
    page.wait_for_timeout(500) # Wait for state update
    page.click("header button") # The shopping bag in header

    page.wait_for_url("**/cart")
    print("Cart loaded.")
    page.screenshot(path="verification/cart.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
