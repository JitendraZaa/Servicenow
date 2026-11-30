# Episode 15: The Loan table, a reference to Rig and a form people can use

Paths: A D

In this episode you add the Loan table, which points at a rig and a borrower, tidy its form and list, and enter the first loan. A rig has a state, but nothing says who has it. A loan is its own thing: a rig, a person, a start date, a due date and a return date. Choosing the rig from a list avoids spelling differences.

New terms: reference field, display value, form layout, list layout, default value, dot-walking.

## Before you start

- You finished [episode 14](../14-scoped-app): the Equipment Loans application (scope `x_2016477_equipm_0`), the Rig table `x_2016477_equipm_0_rig` and ARC-RIG-001 exist.
- Priya Nair exists from [episode 01](../01-first-incident).
- Use your own scope in place of `x_2016477_equipm_0` if yours differs.

## Steps

1. Open the All menu, filter for `Studio` and open System Applications > ServiceNow Studio. Click the Equipment Loans tab; the app page shows the Scope `x_2016477_equipm_0` and Data: Rig.
2. Click Data > Add > Table > Continue, choose Create a blank table > Continue, then Create new table > Continue (a loan extends nothing). Label `Loan`; the name fills in as `loan`, giving `x_2016477_equipm_0_loan`. Tick Auto number. Studio suggests the prefix LOA, starting number 1000 and 7 digits: change the prefix to `LOAN`. Click Continue. On the permissions page give admin All and user Read, then Continue. When "Your table is ready" shows, the table is created with 5 access controls.
3. Click Edit table. Table builder lists Created, Created by, Number (default `javascript:global.getNextObjNumberPadded()`), Updated, Updated by and Updates. Add the fields (close the "Field was added" message before adding the next one):

   | Column | Type | Notes |
   |---|---|---|
   | rig | Reference to Rig [x_2016477_equipm_0_rig] | Mandatory |
   | borrower | Reference to User [sys_user] | Mandatory |
   | start_date | Date (day, YYYY-MM-DD) | |
   | due_date | Date (day, YYYY-MM-DD) | |
   | returned_date | Date (day, YYYY-MM-DD) | |
   | state | Choice | Active `active`, Returned `returned`; default `active` |
   | reminder_sent | True/false | default false; used in a later episode |

   For a reference field open its panel, choose Type Reference, then in the Reference section search for the table (`equipm_0_rig` shows Rig under Application tables; `sys_user` shows User under Exact match tables) and tick Mandatory. Click Save; 13 fields are listed.
4. On the app page choose the menu > Refresh; Data lists Loan and Rig. Click Create > Module > Continue. Title `Loans`, Application menu `Equipment Loans`, Link Type tab: List of Records, Table `Loan [x_2016477_equipm_0_loan]`. Click Submit. The menu editor shows Equipment Loans > Loans, Rigs.
5. Close Studio's browser tab. In the instance filter the All menu for `Equipment Loans` (refresh the menu with its refresh icon), open Loans, and click New. The form shows only the Number (here LOAN0001001) because the form layout was made before the fields existed.
6. From the form's header menu choose Configure > Form Layout. If ServiceNow offers Form Builder, choose Not Now. Move the fields into Selected under Number in this order: Rig, Borrower, Start date, Due date, Returned date, State, Reminder sent, then Save. A new form shows all fields in that order, with Rig and Borrower marked mandatory, State Active and Reminder sent unticked.
7. Back on Equipment Loans > Loans, right-click a column header > Configure > List Layout. Put Number, Rig, Borrower, Due date and State in Selected and move the five system columns back to Available. Save.
8. Dot-walking reaches a field of the linked record. Open List Layout again, select Rig [+], click the expand icon above the arrows (it lists `.Rig-->Rig fields`) and double-click Location; Selected shows Rig.Location. Save. The list now shows the rig's location.
9. Click New and create the first loan: Rig ARC-RIG-001 (type `ARC-RIG` and pick it); Borrower Priya Nair; Start date today (2026-11-07 in the video); Due date 2027-01-06, about 60 days later, so it does not turn overdue during the series; State Active. Click Submit. The list shows LOAN0001004 | ARC-RIG-001 | Priya Nair | 2027-01-06 | active | Lab A. Numbers LOAN0001001 to LOAN0001003 were taken by forms opened but not saved, so your first number may differ. The list shows the stored value `active`; the form shows the label.
10. Open Equipment Loans > Rigs > ARC-RIG-001, set State to On loan and click Update. The Rigs list shows `on_loan`. No rule does this yet; a later episode automates it.

Result: one loan, LOAN0001004, for ARC-RIG-001 and Priya, Active, and the rig list shows ARC-RIG-001 on_loan.

## Your turn

1. Add Rig > Name as a second dot-walked column in the Loan list, then remove it.
2. Move Reminder sent above State on the form, check it, then move it back.
3. After [episode 16](../16-import-rigs) loads ARC-RIG-018: create a practice loan for ARC-RIG-018 to Sam Ortiz, read the number it gets, then delete that loan by its number.

## Clean up

Keep the layouts as built and only the first loan. Delete any practice loan by its number. ARC-RIG-018 stays Available.

## Previous and next

Previous: [Episode 14: A scoped app](../14-scoped-app)

Next: [Episode 16: Import 20 rigs from a spreadsheet](../16-import-rigs), where you load the lab's whole rig list at once.
