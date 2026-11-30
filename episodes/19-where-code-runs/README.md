# Episode 19: Where code runs

Paths: D

In this episode you write your first line of ServiceNow code and see where it runs. The Equipment Loans app so far only stores what someone types; rules like "is this rig free" need code. A check in the browser can be skipped, a check on the server cannot, so you need to know where code runs.

New terms: script, server, browser (client), JavaScript, Scripts - Background, scope picker, gs.info, console.log, system log.

## Files in this folder

- [hello-server.js](hello-server.js): one line, `gs.info('Hello from the server');`, to compare with what you type.

You type the line yourself in the script box; nothing is pasted from this repo.

## Before you start

- You finished [episode 18](../18-policies-and-packaging). The Equipment Loans application exists with its Rig and Loan tables.
- Sign in as `admin`. Chrome developer tools are free and need no setup.

## Steps

1. On the instance home page open Chrome's developer tools straight on the Console with Cmd+Option+J (Windows: Ctrl+Shift+J). Click Clear console so only your line shows. Type `console.log('hello from the browser')` and press Return. The line prints with a source label such as `VM9134:1` and a grey `undefined` underneath (an extra response; your message printed). This ran in your browser; nothing was sent to ServiceNow. Close the tools with their X.
2. Open the All menu, filter for `Scripts - Background` and open System Definition > Scripts - Background. Read the warning "Running freeform script can cause system disruption or loss of data." The page has a script editor, a Run Script button, an "in scope" picker and check boxes, which you leave as they are. It is the admin's workbench for running server code once; finished code lives in the application.
3. Open the scope picker. It lists the scope names, global and `x_2016477_equipm_0`. It already shows `x_2016477_equipm_0` because Equipment Loans is the current application; keep it so the script runs as part of the app.
4. Type in the script box: `gs.info('Hello from the server');` and click Run Script. The page shows `Script completed in scope x_2016477_equipm_0: script` and then the line `x_2016477_equipm_0: Hello from the server`. A scoped run labels the line with the scope.
5. Open the All menu, filter for `System Log` and scroll the results to System Logs > System Log > All (the Setup Hub group at the top has its own pre-filtered All; not that one). In the Log list, type `Hello from the server` in the Message column's search box and press Return. The breadcrumb reads "Message starts with Hello from the server" and one row shows the same sentence: Level Information, a Created time and Source `x_2016477_equipm_0`.

Result: the output page and the log row show the same sentence; the browser console showed its own line, which the system log does not.

## Your turn

1. Change the sentence to include your name, run it, and find the new row in the System Log.
2. Type `gs.info('one'); gs.info('two');` on one line. Two output lines and two log rows appear.
3. In the browser console type `console.log(2 + 3)`. It prints 5 in the console and nothing appears in the System Log.

## Clean up

Nothing is stored except system log entries. Close the developer tools.

## Previous and next

Previous: [Episode 18: UI policy, data policy, and what moves an app](../18-policies-and-packaging)

Next: [Episode 19a: JavaScript in three ideas](../19a-javascript-basics), where you type a variable, an object and a function.
