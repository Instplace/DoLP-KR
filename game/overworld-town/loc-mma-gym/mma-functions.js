/**
 * MMA SHIT BOYS
 *
 * First param is gonna be the type of combat extended workout, your gains are the base stat increase you're going to apply
 *
 * @param {string} workout Workout type
 * @param {number} gains Stat gain
 */

function MMA(workout, gains) {
	gains = Number(gains);
	workout = String(workout);
	if (V.combatExtended[workout] > 1000 || V.AMCTraits.halfGain === 1) {
		V.combatExtended[workout] += (gains / V.AMCTraits[workout]) * ((V.statGainMult / 100) * (1 + (0.5 * V.featsBoosts.upgrades.transcend) / 100));
	} else {
		V.combatExtended[workout] += gains * ((V.statGainMult / 100) * (1 + (0.5 * V.featsBoosts.upgrades.transcend) / 100));
	}
	V.combatExtended[workout] = Math.clamp(V.combatExtended[workout], 0, 1000 * V.AMCTraits[workout]);
}
DefineMacro("MMA", MMA);
