/**
 * @author Jitendra Zaa
 * Episode 22: business rule "Mark rig on loan".
 * Table: Loan | When: after | Insert | Condition: State is active
 */
(function executeRule(current, previous /*null when async*/) {

	var rig = new GlideRecord('x_2016477_equipm_0_rig');
	if (!rig.get(current.getValue('rig'))) {
		return;
	}

	rig.setValue('state', 'on_loan');
	// update returns null when the save did not happen
	if (!rig.update()) {
		gs.error('Rig ' + rig.getValue('asset_tag') + ' was not marked On loan.');
	}

})(current, previous);
