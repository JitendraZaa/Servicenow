# Episode 14: A scoped app, Equipment Loans and the Rig table

Paths: A D

In this episode you start the test lab's own application, Equipment Loans, and build the table that lists its rigs. The lab lends oscilloscopes and thermal chambers on sticky notes, so nobody knows who has which rig. An application keeps this work in one named box, apart from everything else on the instance. This is the first episode of Season 2.

New terms: application, scope (Global versus scoped), ServiceNow Studio, table, field type, choice label and value, display field, unique, application menu and module, list layout.

## Before you start

- You finished [episode 13](../13-cmdb-basics). Season 1 built everything in Global, the shared area of the instance. The scope picker (globe icon in the banner) reads Application scope: Global, Update set: Default [Global]; this episode is the first one in a scoped application.
- Sign in as `admin` on your own developer instance.
- Scope: ServiceNow builds the application scope from your instance's company code, so yours may not match the video. In the video the scope is `x_2016477_equipm_0`, the table is `x_2016477_equipm_0_rig` and the roles are `x_2016477_equipm_0.admin` and `x_2016477_equipm_0.user`. If your app page shows another scope, replace `x_2016477_equipm_0` with yours in every table, role and script name from here on.

## Steps

1. Open the All menu, filter for `Studio` and open System Applications > ServiceNow Studio. Studio opens in its own browser tab on its home page. Studio is the one place for building an application.
2. In Studio click the Create (+) icon in the left rail, then App. Choose On your own and Continue. Name `Equipment Loans`, Description `Lends the test lab's rigs and tracks loans.`, Scope: Scoped (the default; Global is the other choice). Click Continue. The form has no scope name field; Studio builds the scope for you. The next page offers two default roles, admin and user. Click Continue.
3. Wait for "Sit tight while we create this app", then click View app details. The app page shows App type Custom and the Scope `x_2016477_equipm_0`, and under Security the two roles `x_2016477_equipm_0.admin` and `x_2016477_equipm_0.user`. The status bar at the bottom reads Scope: Equipment Loans and Update Set: Default, so the application's changes go into its own Default update set (episode 18 opens that list).
4. Click Data > Add > Table > Continue, choose Create a blank table > Continue, then Create new table > Continue. A rig is not a task, so the table extends nothing and gets no Task fields.
5. Label `Rig`. The table name prefix is the scope and the name fills in as `rig`, giving `x_2016477_equipm_0_rig`; do not retype it. Leave Make extensible and Auto number unticked and click Continue. On the permissions page give the role `x_2016477_equipm_0.admin` All and the role `x_2016477_equipm_0.user` Read, then Continue. These choices create the table's first access controls (5 in all). "Your table is ready" shows a Blank table named Rig with 0 records.
6. Click Edit table to open Table builder. It already lists the five columns ServiceNow adds itself: Created, Created by, Updated, Updated by and Updates. Add five fields:

   | Column | Type | Notes |
   |---|---|---|
   | asset_tag | String | Mandatory (field panel), Display (switch in the row), Unique (step 9) |
   | name | String | |
   | type | Choice | choices in step 8 |
   | location | String | |
   | state | Choice | default `available` |

   Click Save. The display field names a rig wherever it appears as a link.
7. State choices (label, value): open State > Choices > Add. Available `available`; On loan `on_loan`; In repair `in_repair`. The Value box copies the label while you type, so clear it and type the lower-case value. Click Apply, set Default value `available` and click Save. Later steps match the stored value, not the label.
8. Type choices the same way: Oscilloscope `oscilloscope`; Thermal chamber `thermal_chamber`; Test laptop `test_laptop`; Power supply `power_supply`; Signal generator `signal_generator`. Apply and Save. Type now shows 5 Choices and State 3 Choices.
9. Make the tag unique: Asset tag > More properties available > Go to full dictionary entry > Advanced view > tick Unique > Update. Table builder has no Unique box, and two rigs must never share a tag.
10. Back on the app page choose the menu > Refresh. Data lists Table (1) and Table Column (6); Security lists Access Control (5) and Role (2). Episode 17 starts from these roles.
11. Studio does not make the menu in this release, so you create it by hand. Create > Application Module > Continue. In "Tell us about your application menu" set Title `Equipment Loans` and click Create; the application menu is the heading in the All menu. The wizard's table search does not list custom tables, so create the link as its own file: Create > Module > Continue. Title `Rigs`, Application menu `Equipment Loans` (pick it from the lookup), Link Type tab: List of Records, Table `Rig [x_2016477_equipm_0_rig]`. Click Submit. The menu editor shows Equipment Loans > Rigs.
12. Close Studio's browser tab. In the instance filter the All menu for `Equipment Loans` (use its refresh icon, because the menu was just made) and open Equipment Loans > Rigs. The list is empty and shows only the system columns. Open a column's menu > Configure > List Layout, move Asset tag, Name, Type, Location and State to Selected (the system columns go back to Available) and click Save.
13. Click New and fill the first rig:

   | Field | Value |
   |---|---|
   | Asset tag | ARC-RIG-001 |
   | Name | Oscilloscope 1 |
   | Type | Oscilloscope |
   | Location | Lab A |
   | State | Available |

   Click Submit. The list shows one row: ARC-RIG-001, Oscilloscope 1, oscilloscope, Lab A, available. The list shows the stored values; the form shows the labels.

Result: Studio lists the Rig table, and Equipment Loans > Rigs shows ARC-RIG-001, created by admin.

## Your turn

1. Add a rig `PRACTICE rig` with asset tag `PRACTICE-001` and type Signal generator. Then delete it.
2. Add a field Calibration due (Date) to the table and place it on the form. Then delete the field and take it off the form.
3. In Studio open the table's columns in Table builder and say which ones ServiceNow added itself.

## Clean up

Delete `PRACTICE rig` and the Calibration due field. Keep ARC-RIG-001 only.

## Previous and next

Previous: [Episode 13: CMDB basics](../13-cmdb-basics)

Next: [Episode 15: The Loan table](../15-loan-table), where you add the table that points at a rig and a borrower.
