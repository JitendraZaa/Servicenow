# Episode 17: Roles and ACLs, who may create, read and delete

Paths: A D

In this episode you decide who may lend a rig and who may delete one, test it as Priya, and read the rule that decided. Without rules anyone with a login could open the rig list and delete a row. Engineers need to borrow a rig; only the lab admin should change the rig list.

New terms: role, access control (ACL), operation, elevated privilege, dictionary, Debug Security Rules, impersonation.

## Before you start

- You finished [episode 16](../16-import-rigs): twenty rigs, one active loan (LOAN0001004), roles `x_2016477_equipm_0.user` and `x_2016477_equipm_0.admin` from episode 14.
- Sign in as `admin`. Use your own scope in place of `x_2016477_equipm_0` if yours differs.

## Steps

1. Open the All menu, filter for `Roles` and open User Administration > Roles. Search Name for `x_2016477` and open `x_2016477_equipm_0.admin`. Its Contains Roles list is empty: the app wizard made both roles but did not link them. Click Edit..., search `x_2016477`, add `x_2016477_equipm_0.user` and Save. The change is queued, so choose Reload form from the form's context menu; Contains Roles (1) now lists `x_2016477_equipm_0.user`.
2. Click your picture or initials in the banner and choose Elevate role. Tick `security_admin` and click Update. ACLs can only be edited in an elevated session, which lasts until you log out. The user menu now shows security_admin.
3. Open the All menu, System Security > Access Control (ACL). In the filter choose the field Name, operator starts with, value `x_2016477_equipm_0`, and click Run. Ten rules were generated: for each table create, delete, read, read and write. Read the Operation column; each operation needs the admin role, and read also allows the user role. No field rules exist.
4. Make two edits so the rules match the matrix below. Open the Loan create rule: double-click the Requires role cell, change `x_2016477_equipm_0.admin` to `x_2016477_equipm_0.user` (type it and pick it), click the green tick and Update. Do the same for the Loan write rule. The Rig rules already match. The rule description still says admin; it is not changed.
5. Open the All menu, filter for `Users` and open User Administration > Users. Search Name for `Priya Nair` and open `priya.nair`. The Roles tab is empty. Click Edit..., add `x_2016477_equipm_0.user` and Save. This is one direct grant, no group. Her Roles list now shows that role (Inherited false) and a system role, `snc_required_script_writer_permission`, which is inherited.
6. Open Equipment Loans > Loans > LOAN0001004. Right-click the Borrower label > Configure Dictionary, open the Advanced view link and, in Attributes, type `ref_ac_columns=user_name,ref_ac_columns_search=false`. Click Update. The dictionary stores each field's settings. On this instance the people lookup also searches each user's email, and Priya's role may not search email, so part of her search would be refused. This setting shows the user ID beside the name and searches the name only.
7. Still as admin, open the All menu, System Security > Debugging > Debug Security Rules. A second browser tab, Script Debugger, opens on its Session Log page. Leave it open and go back to the first tab (Cmd-Option-Left; Ctrl+Shift+Tab on Windows).
8. Click the avatar > Impersonate user, search `Priya`, pick Priya Nair (`priya.nair`) and click Impersonate user. By clicks only: All menu, filter `Equipment Loans`, Equipment Loans > Loans. The list now has a New button.
9. Click New (the form number was LOAN0001009 in the video). Rig `ARC-RIG-018`; Borrower `Priya`, picking Priya Nair `priya.nair` with no warning banner; Start date 2026-11-07; Due date 2026-11-21 (two weeks). Click Submit. The list shows LOAN0001004 and LOAN0001009 (ARC-RIG-018, Priya Nair, 2026-11-21, active, Lab B).
10. Still as Priya, open Equipment Loans > Rigs: there is no New button. Open ARC-RIG-001: every field is read-only, with no Update and no Delete, and the form's context menu offers only Export, Create Favorite, Copy URL and Reload form.
11. Go to the Script Debugger tab (Cmd-Option-Right). In the Session Log type `rig/delete` in the Filter for log text box and press Enter. Click the newest `x_2016477_equipm_0_rig.do` transaction. The log shows `PATH = record/x_2016477_equipm_0_rig/delete CONTEXT = ARC-RIG-001 RC = false` and, under it, the rule row `record/x_2016477_equipm_0_rig/delete Decision Type:Allow If`. RC is the result: false means delete is not allowed. The log names the rule, not the role; you read the role (`x_2016477_equipm_0.admin`) in step 3.
12. Go back to the first tab. Click the avatar > End impersonation. Open Equipment Loans > Rigs > ARC-RIG-001 as admin: Update and Delete are on the form (do not click them).
13. Open Equipment Loans > Loans, open LOAN0001009, click Delete and confirm. Only LOAN0001004 remains.
14. Open the All menu, System Diagnostics > Session Debug > Disable All. Close the Script Debugger tab. Click the avatar > Elevate role, untick `security_admin` and click Update.

## Permission matrix

| Table | read | create | write | delete |
|---|---|---|---|---|
| Rig (`x_2016477_equipm_0_rig`) | user | admin | admin | admin |
| Loan (`x_2016477_equipm_0_loan`) | user | user | user | admin |

`x_2016477_equipm_0.admin` contains `x_2016477_equipm_0.user`, so an admin has every row. These are the table-operation rules the app generated plus the two Loan edits above; no field rules were made.

Result: Priya saved a loan, her rig form has no Delete, and the debug log names the delete rule that said no.

## Your turn

1. Create a user `PRACTICE visitor` with no role, impersonate, and say what the Loan list shows. Then delete that user.
2. Read only: in the ACL list filtered to `x_2016477_equipm_0`, open the Rig delete rule and read its Requires role and any condition. Say which of Priya, Sam (no app role) and the admin would pass, then check your answer in the debug log. Nothing changes.
3. Give Sam Ortiz the user role directly on his user record, check the Session Log as Sam and read why a create passes. Then remove exactly that grant. The group Arcwell Lab Team stays unchanged.

## Clean up

Delete the practice loan (by LOAN number) and the practice user. Priya keeps `x_2016477_equipm_0.user`. Debug off, elevation dropped.

## Previous and next

Previous: [Episode 16: Import 20 rigs from a spreadsheet](../16-import-rigs)

Next: [Episode 18: UI policy, data policy, and what moves an app](../18-policies-and-packaging).
