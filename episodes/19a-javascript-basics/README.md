# Episode 19a: JavaScript in three ideas

Paths: D

In this episode you type the three ideas every later script uses: a variable, an object and a function. You practise on a made-up rig that lives only inside the script, so nothing in the app can change.

New terms: variable, value (text and number), object and its properties, function, parameter, return, calling a function, joining text with +.

## Files in this folder

- [hello-glide.js](hello-glide.js): the finished script, with tab indentation as the editor makes it, to compare with what you type.

## Before you start

- You finished [episode 19](../19-where-code-runs): you know Scripts - Background and the scope picker.
- Sign in as `admin`. The rig in the script, Sample oscilloscope, is invented; it is not read from the Rig table and has nothing to do with ARC-RIG-001.

## Steps

1. Open the All menu, filter for `Scripts - Background` and open System Definition > Scripts - Background. Keep the scope picker on `x_2016477_equipm_0`.
2. Select all in the editor and clear it. Type the header comment: `/**`, then `@author Jitendra Zaa` and a few lines saying what the script does. The editor adds the ` * ` at the start of each comment line and the closing ` */` by itself, and it closes each `{` and bracket for you.
3. Stage A, the variable. Type `var daysOut = 14;` and `gs.info('Days out: ' + daysOut);`. Click Run Script. The page shows `x_2016477_equipm_0: Days out: 14`. A variable is a labelled box holding a value; `+` joins it to text. Press Cmd+[ (Windows: Alt+Left) to bring the editor back with your script.
4. Stage B, the object. Add `var rig = {` with `name: 'Sample oscilloscope',` and `state: 'available'`, and close it with `};`. Replace the Days out line with `gs.info(rig.name + ' is ' + rig.state);`. Run. The page shows `x_2016477_equipm_0: Sample oscilloscope is available`. An object bundles labelled values about one thing; a dot reads one part.
5. Stage C, the function. Add `function describe(aRig, days) {` returning `aRig.name + ' is ' + aRig.state + ' and can be lent for ' + days + ' days'`, and replace the log line with `gs.info(describe(rig, daysOut));`. Run. The page shows `... Sample oscilloscope is available and can be lent for 14 days`. A function is a named recipe that takes inputs and returns a result.
6. Stage D, change the inputs. Change `daysOut` to `7` and `state` to `'on_loan'`, and run again: `... Sample oscilloscope is on_loan and can be lent for 7 days`. The same recipe gives a different sentence. The file in this folder keeps the stage C values (14 and available).
7. Open the All menu, filter for `System Log` and scroll to System Logs > System Log > All. Type `Sample oscilloscope` in the Message column's search box and press Return ("Message starts with Sample oscilloscope"). Three rows show, one per run that printed the rig: `Sample oscilloscope is available`, `... is available and can be lent for 14 days` and `... is on_loan and can be lent for 7 days`, all Information with Source `x_2016477_equipm_0`.

`var` is used through this series because it works in every server script. Newer keywords exist: the Equipment Loans application's JavaScript mode is ECMAScript 2021 (ES12).

Result: the log shows the sentences about the Sample oscilloscope; the Rig table shows no change.

## Your turn

1. Change the object's `name` to `Sample power supply`. The sentence names it.
2. Add a second function `rigLabel(aRig)` that returns the name and state in brackets, and log `rigLabel(rig)`. You get a line such as `Sample oscilloscope (available)`.
3. Add a second variable `owner = 'Arcwell Lab Team'` and put it into the sentence. The sentence ends with the owner.

## Clean up

Nothing is stored except system log entries.

## Previous and next

Previous: [Episode 19: Where code runs](../19-where-code-runs)

Next: [Episode 20: Reading records with GlideRecord](../20-gliderecord-query), where you read the Loan table with a query.
