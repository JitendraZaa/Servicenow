# Episode 16: Import 20 rigs from a spreadsheet with an import set

Paths: A

In this episode you load twenty rigs from a CSV file with an import set and a transform map, then load the file again to show that it does not create copies. Typing twenty rigs by hand takes an hour and adds mistakes, and the spreadsheet changes later.

New terms: data source, import set, staging table, transform map, field map, coalesce, choice action.

## Files in this folder

- [rigs.csv](rigs.csv): twenty invented rigs (ARC-RIG-001 on loan, ARC-RIG-019 in repair, the rest available). The type and state columns hold stored values.
- [rigs-reload.csv](rigs-reload.csv): the same rows with ARC-RIG-004 moved to Lab C.

## Before you start

- You finished [episode 15](../15-loan-table): ARC-RIG-001 exists and is On loan.
- Sign in as `admin`. Use your own scope in place of `x_2016477_equipm_0` if yours differs (the Rig table is `x_2016477_equipm_0_rig`).

## Steps

1. Open `rigs.csv` in VS Code and read the header: asset_tag, name, type, state, location. Look at the data before loading it, including the stored values such as on_loan and thermal_chamber.
2. In the instance open the All menu, filter for `Load Data` and open System Import Sets > Load Data. The wizard creates a staging table, the plain holding table where rows land first.
3. Import set table: Create table, Label `Rig import`. The name fills in as `x_2016477_equipm_0_rig_import`: the prefix is the application scope. Source of the import: File. Choose `rigs.csv` and click Submit. The progress page shows Complete, Success and "Processed: 20, inserts 20": twenty rows went into the staging table, not into Rig yet.
4. Open Loaded data: 20 rows in import set ISET0010003, State Pending. Go back to the progress page.
5. Click Create transform map. Name `Rig import to Rig`, Source table Rig import, Application Equipment Loans, Target table Rig (`x_2016477_equipm_0_rig`). From the header menu choose Save.
6. In Related Links click Auto Map Matching Fields. "Field maps created" and the Field Maps tab lists 5: u_name to name, u_type to type, u_asset_tag to asset_tag, u_location to location and u_state to state.
7. Open the u_asset_tag map and tick Coalesce, then Update. The list shows Coalesce true. The tag never repeats, so it is the rule for "same record".
8. Look at the type and state maps. Each has a Choice action, create by default (the other options are ignore and reject). The field map form does not show it, so do not change it.
9. In Related Links click Transform. In "Specify Import set and Transform map" check ISET0010003 and the map Rig import to Rig, then click Transform. When "Transformation complete" shows, open the Transform history: Total 20, Inserts 19, Updates 0, Ignored 1, Skipped 0, Errors 0. ARC-RIG-001 is in the file unchanged, so it is ignored.
10. Open Equipment Loans > Rigs: "1 to 20 of 20". ARC-RIG-019 shows in_repair, and ARC-RIG-001 is still On loan in Lab A.
11. Open `rigs-reload.csv` and find ARC-RIG-004 in Lab C (line 5).
12. Load Data again, choose Existing table, pick `Rig import [x_2016477_equipm_0_rig_import]`, choose `rigs-reload.csv` and Submit. Progress again says "Processed: 20, inserts 20": those are rows into the staging table. Click Run Transform and Transform (ISET0010004). The history shows Total 20, Inserts 0, Updates 1, Ignored 19, Errors 0: only ARC-RIG-004 changed.
13. Open Equipment Loans > Rigs again: 20 rows and ARC-RIG-004 shows Lab C.

Result: exactly twenty rigs, and a second run creates no copies.

## Your turn

1. Copy the transform map as `PRACTICE map` without coalesce and load `rigs.csv`. Asset tag is unique, so rows for existing tags are not accepted; read the history. Then delete `PRACTICE map` and check there are still twenty rigs with ARC-RIG-004 in Lab C. Do not load `rigs.csv` again.
2. Add a row ARC-RIG-021 `PRACTICE rig` to a copy of `rigs-reload.csv` and load it with the real map. Then delete ARC-RIG-021 and load `rigs-reload.csv` once more.
3. Open the staging table and compare a row with the rig it made.

## Clean up

Keep twenty rigs, ARC-RIG-004 in Lab C and the loan unchanged. Import history rows stay.

## Previous and next

Previous: [Episode 15: The Loan table](../15-loan-table)

Next: [Episode 17: Roles and ACLs](../17-roles-and-acls).
