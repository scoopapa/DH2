type RobotMastersFormatsData = Omit<import('../../../sim/dex-species').ModdedSpeciesFormatsData, 'tier'> & {
	tier?: string,
};

export const FormatsData: {[k: string]: RobotMastersFormatsData} = {

	// MM1.
	megaman: {tier: "RM"},
	cutman: {tier: "RM"},
	gutsman: {tier: "RM"},
	iceman: {tier: "RM"},
	bombman: {tier: "RM"},
	fireman: {tier: "RM"},
	elecman: {tier: "RM"},

	// MM2.
	metalman: {tier: "RM"},
	airman: {tier: "RM"},
	bubbleman: {tier: "RM"},
	quickman: {tier: "RM"},
	crashman: {tier: "RM"},
	flashman: {tier: "RM"},
	heatman: {tier: "RM"},
	woodman: {tier: "RM"},

	// MM3.
	needleman: {tier: "RM"},
	magnetman: {tier: "RM"},
	geminiman: {tier: "RM"},
	hardman: {tier: "RM"},
	topman: {tier: "RM"},
	snakeman: {tier: "RM"},
	sparkman: {tier: "RM"},
	shadowman: {tier: "RM"},

	// MM4.
	brightman: {tier: "RM"},
	toadman: {tier: "RM"},
	drillman: {tier: "RM"},
	pharaohman: {tier: "RM"},
	ringman: {tier: "RM"},
	dustman: {tier: "RM"},
	diveman: {tier: "RM"},
	skullman: {tier: "RM"},

	// MM5.
	gravityman: {tier: "RM"},
	waveman: {tier: "RM"},
	stoneman: {tier: "RM"},
	gyroman: {tier: "RM"},
	starman: {tier: "RM"},
	chargeman: {tier: "RM"},
	napalmman: {tier: "RM"},
	crystalman: {tier: "RM"},

	// MM6.
	blizzardman: {tier: "RM"},
	centaurman: {tier: "RM"},
	flameman: {tier: "RM"},
	knightman: {tier: "RM"},
	plantman: {tier: "RM"},
	tomahawkman: {tier: "RM"},
	windman: {tier: "RM"},
	yamatoman: {tier: "RM"},

	// MMV Stardroids.
	stardroidterra: {tier: "RM"},
	stardroidmercury: {tier: "RM"},
	stardroidvenus: {tier: "RM"},
	stardroidmars: {tier: "RM"},
	stardroidjupiter: {tier: "RM"},
	stardroidsaturn: {tier: "RM"},
	stardroiduranus: {tier: "RM"},
	stardroidpluto: {tier: "RM"},
	stardroidneptune: {tier: "RM"},

	// Mega Man & Bass.
	dynamoman: {tier: "RM"},
	coldman: {tier: "RM"},
	groundman: {tier: "RM"},
	pirateman: {tier: "RM"},
	burnerman: {tier: "RM"},
	magicman: {tier: "RM"},

	// MM9.
	concreteman: {tier: "RM"},
	tornadoman: {tier: "RM"},
	splashwoman: {tier: "RM"},
	plugman: {tier: "RM"},
	jewelman: {tier: "RM"},
	hornetman: {tier: "RM"},
	magmaman: {tier: "RM"},
	galaxyman: {tier: "RM"},
};
