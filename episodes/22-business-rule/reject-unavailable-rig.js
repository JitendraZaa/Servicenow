/**
 * @author Jitendra Zaa
 * Episode 22: business rule "Reject loan for unavailable rig".
 * Table: Loan | When: before | Insert | Condition: State is active
 */
(function executeRule(current, previous /*null when async*/) {

	// A checkout needs a rig that exists.
	var rig = new GlideRecord('x_2016477_equipm_0_rig');
	if (!current.getValue('rig') || !rig.get(current.getValue('rig'))) {
		gs.addErrorMessage('Choose an existing rig.');
		current.setAbortAction(true);
		return;
	}

	// Only an available rig can be lent.
	if (rig.getValue('state') !== 'available') {
		gs.addErrorMessage('This rig is not available.');
		current.setAbortAction(true);  // stop the save
	}

})(current, previous);
