/**
 * @author Jitendra Zaa
 * Episode 20: list active loans that are past their due date.
 * Run in Scripts - Background with the scope set to Equipment Loans.
 */

var today = new GlideDate().getValue();  // today as yyyy-MM-dd

var gr = new GlideRecord('x_2016477_equipm_0_loan');  // the Loan table
gr.addEncodedQuery('state=active^due_date<javascript:gs.beginningOfToday()');  // one string, copied from the list filter
gr.orderBy('due_date');  // oldest first
gr.query();  // run the search

var count = 0;  // a counter starts at zero
// repeat for each match
while (gr.next()) {
	count++;  // add one
	// dot-walk to the rig tag, and the borrower name instead of the sys_id
	gs.info(gr.rig.asset_tag.toString() + ' | ' + gr.borrower.getDisplayValue() + ' | due ' + gr.getValue('due_date'));
}
gs.info('Overdue loans: ' + count);
