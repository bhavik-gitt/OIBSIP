# Level 3 delivery plan

The Oasis Infobyte SIP task list (pp. 10–11) specifies one pizza delivery application. These milestones group its requirements into testable changes. All boxes below remain open.

## 1. Accounts
- [ ] Register customers with email verification. A new account stays unverified until a valid link is used. Test duplicate email addresses, expired links and reuse.
- [ ] Issue a JWT on verified login. Reject invalid credentials and unauthorised access. Support password recovery by emailed reset link.
- [ ] Provide separate admin login. Public registration must never grant admin rights, even if the request supplies an admin role.

## 2. Menu and builder
- [ ] Display available pizza varieties on the customer dashboard.
- [ ] Present five bases, then five sauces, then cheese, then multiple vegetables. Require one base, sauce and cheese. Preserve choices when going back.
- [ ] Show selected ingredients and the server-calculated total before checkout.

## 3. Payment and inventory
- [ ] Use Razorpay test checkout. Confirm a successful payment on the server. Cancellation or failure leaves stock unchanged. Replaying success must never decrement twice.
- [ ] Show admins stock for bases, sauces, cheeses and vegetables. Allow manual adjustments to each item. Verify a confirmed order deducts the correct quantities.
- [ ] Schedule an email to the admin when stock falls below a configurable limit. For a limit of 20 test 20, 19 and restocking.

## 4. Fulfilment
- [ ] Show all incoming orders in the admin panel. Allow Order Received → In Kitchen → Sent to Delivery.
- [ ] Refresh the customer's own dashboard automatically. Test with customer and admin in separate browsers and reject access to another customer's order.

## 5. Evidence and submission
- [ ] Review onboarding materials, complete the LinkedIn profile and check public GitHub visibility.
- [ ] Update both READMEs and include screenshots. Record an end-to-end demo beginning with a static two-second card showing Bhavik Ratnottar, Web Development and Designing, and Pizza Delivery Full-Stack Application.
- [ ] Share the demo on LinkedIn, tag Oasis Infobyte and include #oasisinfobyte. Leave substantive comments on at least two cohort peers' demos.
- [ ] Submit through the official orientation form by 15 January 2027 with the repository and live demo if applicable. Use the email's YourName_TaskNumber convention for uploaded files. Keep the task-list folder name for GitHub.
