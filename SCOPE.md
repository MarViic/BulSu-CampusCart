# SCOPE

## Required features:
- Registration and admin account approval (BulSU email or student/employee ID)
- Browse / search (by category and by name)
- Post listing (photos, price, condition, stock)
- Order with meetup (designated campus spot, cash or GCash on meetup)
- Order status (Pending → Confirmed → Completed)
- Stock (decreases on completed order, "Sold out" at 0)
- Components section (course/subject tags, condition grading: Working, Tested, For Parts)
- In-app chat
- Ratings and reviews
- Report and moderation (report button, admin removes listings and suspends users)
- Official laboratory seller account
- Admin reports (transactions and top categories)

## Exclusions (not now):
- Delivery or shipping tracking (meetups only)
- In-app payment gateway or e-wallet
- Dispute resolution or refund handling
- Native mobile app (web-based only for now)
- Access for people outside BulSU or other campuses
- Bidding or auction features

## Trace Table

| Feature | Story ID | Acceptance condition |
|---|---|---|
| Register | US-01 | Given the registration page, When I register with @ms.bulsu.edu.ph email, Then "Waiting for admin approval" shows |
| Account approval | US-02 | Given a pending account, When admin clicks Approve, Then "Verified" badge shows |
| Browse | US-03 | Given home page, When I click Books, Then only Books items show |
| Search | US-04 | Given "Arduino Uno R3" is listed, When I search "arduino", Then it shows in results |
| Post listing | US-05 | Given the Post an Item page, When I post with stock 3, Then item shows "3 in stock" |
| Order with meetup | US-06 | Given an available item, When I order and pick Library Lobby, Then summary shows status "Pending" |
| Order status | US-07 | Given a pending order, When seller clicks Confirm, Then buyer sees "Confirmed" |
| Stock | US-07 | Given stock is 1, When the order is Completed, Then item shows "Sold out" |
| Components by course | US-08 | Given Components page, When I pick "for Embedded Systems", Then only tagged items show |
| Condition grading | US-09 | Given I post a component as "Tested", When it is posted, Then card shows "Tested" |
| In-app chat | US-10 | Given an item page, When I send "Is this still available?", Then seller's inbox shows it unread |
| Ratings and reviews | US-11 | Given a Completed order, When I submit 5 stars, Then seller's average rating updates |
| Report | US-12 | Given a listing, When I report "Prohibited item", Then it appears in admin's report list |
| Moderation | US-13 | Given a reported listing, When admin clicks Remove, Then listing disappears and report shows "Resolved" |
| Official lab seller | US-14 | Given an official lab account, When I post a component, Then "Official BulSU Lab" badge shows |
| Admin reports | US-15 | Given 20 completed orders, When admin opens Reports, Then "20 completed transactions" shows |
