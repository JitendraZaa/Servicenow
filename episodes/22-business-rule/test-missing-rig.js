/**
 * @author Jitendra Zaa
 * Episode 22: server-side test of the missing-rig branch.
 * Run in Scripts - Background with the scope set to Equipment Loans.
 * The form's mandatory check comes first, so this inserts without a rig.
 */
var loan = new GlideRecord('x_2016477_equipm_0_loan');
loan.initialize();
loan.setValue('state', 'active');  // no rig on purpose
var id = loan.insert();  // null when the rule refused it
if (id) {
	gs.info('Loan was created: ' + id);
} else {
	gs.info('Insert refused by the rule. Nothing is saved.');
}
