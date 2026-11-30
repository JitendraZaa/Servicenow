# Episode 18: UI policy, data policy, and what moves an app

Paths: A D

In this episode you make Returned date required when a loan is returned, first on the form and then in the data layer, and you look at what the application is made of and what carries it. A loan marked Returned with no return date does not say when the rig came back.

New terms: UI policy, data policy, update set (for an application), application repository, source control.

## Before you start

- You finished [episode 17](../17-roles-and-acls): both tables, twenty rigs, one active loan (LOAN0001004), roles and the permission matrix.
- Use your own scope in place of `x_2016477_equipm_0` if yours differs.

## Steps

1. Open the All menu, filter for `Studio` and open System Applications > ServiceNow Studio; it opens in its own browser tab on the Equipment Loans app page. Click Create (+) in the left rail > File > Create File. Pick the application `Equipment Loans x_2016477_equipm_0` (not the one without a scope line), search file types for `policy`, choose UI Policy and click Continue. UI policies are app files.
2. Table `Loan [x_2016477_equipm_0_loan]`; Short description `Returned date required when returned`. Add Filter Condition: State is `returned` (type the stored value; the condition value is a text box). The condition says when the rule applies. Right-click the form header > Save. The form now shows the Default view and the related lists UI Policy Actions and UI Policy Related List Actions.
3. In UI Policy Actions click New. For Field name choose Returned date from the tree, set Mandatory to True and click Submit. This is the effect.
4. Back on the UI policy open Related Links > Advanced view. Reverse if false is ticked (with Global, On load and Inherit visible), so when State goes back to Active the field is no longer forced.
5. In the instance open Equipment Loans > Loans > LOAN0001004. Set State to Returned and leave Returned date empty: the field gets the mandatory star. Right-click the header > Save: the message "The following mandatory fields are not filled in: Returned date" appears and nothing is saved. Set State back to Active (the star goes), then right-click the header > Reload form. The loan stays Active with an empty Returned date.
6. In Studio click Create (+) > File > Equipment Loans > search `policy` > Data Policy > Continue. The form has Table, Inherit, Reverse if false, Active, Apply to import sets, Apply to SOAP and Use as UI Policy on client (all ticked except Inherit). Table Loan; Short description `Returned date required when returned`; condition State is `returned`. Right-click the header > Save. In Data Policy Rules click New, choose the field Returned date, set Mandatory to True and Submit. This version belongs to the table, not the form.
7. Point at Apply to import sets, Apply to SOAP and Use as UI Policy on client, the option that also makes it a UI policy. Which entry paths a data policy covers is a setting, not a given.
8. Prove it server-side on a disposable loan, never the first one. Untick Use as UI Policy on client on the data policy and Save (the rule list shows returned_date True / Leave alone), then untick Active on the UI policy and Save. In the instance click Equipment Loans > Loans > New (LOAN0001011 in the video): Rig ARC-RIG-018, Borrower Sam Ortiz, Start date 2026-11-07, Due date 2026-11-21, State Active, Submit. Open it, set State to Returned (no star now) and right-click the header > Save. Two red messages appear: "Data Policy Exception: The following fields are mandatory: Returned date" and "Invalid update". Reload the form (State is Active again), click Delete and confirm, so Loans holds LOAN0001004 only. Then in Studio tick the client box again and Save, and tick Active on the UI policy and Save.
9. In Studio open the app page and, under Files, All. The files are grouped, for example: Client Development > UI Policy (1); Data > Form Section, Table (3) and Table Column; Integrations (Inbound) > Data Source and Table Transform Map; Security > Access Control (10) and Role (2); Server Development > Data Policy (1). The app is exactly these files. Studio's list is not refreshed after new files, so reload Studio first (Cmd-R).
10. In the instance open the All menu, filter for `Local Update Sets` and open System Update Sets > Local Update Sets. Open the row `Default` for Equipment Loans (State In progress) and read its Customer Updates tab (116 in the video, including delete rows for items made and removed while preparing). Find the Data Policy `Returned date required when returned` (INSERT_OR_UPDATE), the Data Policy `Return check` (DELETE), and further down the Data Policy Rule, Data Source and the tables Rig import, Rig and Loan.
11. Export the update set: the Export to XML link shows only while State is Complete. Set State to Complete and right-click the header > Save. The platform makes a new empty set, Default 1, current and shows a blue note; the form now has a Back Out button and the Related Link Export to XML. Click it and the browser downloads `sys_remote_update_set_<id>.xml`. Set State back to In progress, right-click the header > Save (the same blue note shows), then click the Related Link Make This My Current Set so later episodes keep landing in `Default`.
12. Copy the downloaded file into this folder as [arcwell-ep18.xml](arcwell-ep18.xml) and open it in VS Code. The head shows the record type `sys_remote_update_set`, application Equipment Loans, scope `x_2016477_equipm_0` and name `Default`.

An update set carries the captured configuration changes, not table records. The application repository stores published versions that other instances install. Source control keeps the application's files in Git. The rigs and loans are records and travel separately. Read the ServiceNow documentation to choose among the three. This series stays on one developer instance and does not move the application.

Result: both policies exist and the Loan form requires Returned date when State is Returned; a data policy refuses the same change even when the form rules are off.

## Your turn

1. Add a UI policy `PRACTICE due date required` making Due date mandatory and test it on a new loan form without saving. Then delete the policy.
2. Import a one-row Loan CSV with state `returned` and no returned date into its own staging table with its own transform map, and read the import history. First set the Choice action to reject or ignore on both reference field maps, because a misspelt name could otherwise create a new user. Compare the result with step 8: the same refusal appears only if Apply to import sets is on. Then delete the staging table, the map, the import set rows and any loan created.
3. Open `arcwell-ep18.xml` in VS Code and read which kinds of record it holds. Do not assume it names both tables.

## Clean up

Delete every PRACTICE item. Keep the loan Active with no returned date.

## Previous and next

Previous: [Episode 17: Roles and ACLs](../17-roles-and-acls)

Next: [Episode 19: Where code runs](../19-where-code-runs), where you write your first server-side script.
