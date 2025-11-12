export interface VehicleFitment {
  make: string;
  model: string;
  fitmentOptions: {
    mildDrop?: string;
    aggressive?: string;
    bagged?: string;
  };
}

export const vehicleFitmentData: VehicleFitment[] = [
  // BMW
  { make: "BMW", model: "E36", fitmentOptions: { mildDrop: "18x8.5 +35" } },
  { make: "BMW", model: "E90", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22" } },
  { make: "BMW", model: "E90 M3", fitmentOptions: { mildDrop: "18x9.5 +22", aggressive: "18x9 +12", bagged: "18x10.5 +12" } },
  { make: "BMW", model: "E46", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22" } },
  { make: "BMW", model: "E46 M3", fitmentOptions: { mildDrop: "18x9.5 +22", aggressive: "18x9.5 +22", bagged: "18x10.5 +12" } },
  { make: "BMW", model: "E92", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22" } },
  { make: "BMW", model: "F30", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },

  // MAZDA
  { make: "MAZDA", model: "FD RX7", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x10.5 +12" } },
  { make: "MAZDA", model: "FC RX7", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x10.5 +12" } },

  // NISSAN
  { make: "NISSAN", model: "240SX", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "NISSAN", model: "R32", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "NISSAN", model: "R32 GTR", fitmentOptions: { mildDrop: "18x9.5 +22", aggressive: "18x9 +12", bagged: "18x10.5 +12" } },
  { make: "NISSAN", model: "R33", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22" } },
  { make: "NISSAN", model: "R33 GTR", fitmentOptions: { mildDrop: "18x9.5 +22", aggressive: "18x9 +12", bagged: "18x10.5 +12" } },
  { make: "NISSAN", model: "R34", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22" } },
  { make: "NISSAN", model: "R34 GTR", fitmentOptions: { mildDrop: "18x9.5 +22", aggressive: "18x9 +12", bagged: "18x10.5 +12" } },
  { make: "NISSAN", model: "350Z", fitmentOptions: { mildDrop: "18x9.5 +22", aggressive: "18x9 +12", bagged: "18x10.5 +12" } },
  { make: "NISSAN", model: "370Z", fitmentOptions: { mildDrop: "18x9.5 +22", aggressive: "18x9 +12", bagged: "18x10.5 +12" } },
  { make: "NISSAN", model: "300ZX", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x10.5 +12" } },

  // SUBARU
  { make: "SUBARU", model: "IMPREZA/WRX", fitmentOptions: { mildDrop: "18x9 +35", aggressive: "18x9.5 +22", bagged: "18x9+12" } },
  { make: "SUBARU", model: "WRX VA1/2 (2015+)", fitmentOptions: { mildDrop: "18x9 +35", aggressive: "18x9.5 +22", bagged: "18x9+12" } },
  { make: "SUBARU", model: "BRZ", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },

  // TOYOTA/SCION
  { make: "TOYOTA", model: "SUPRA A80", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "TOYOTA", model: "GT86", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "TOYOTA", model: "JZX90", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "TOYOTA", model: "JZX100", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "TOYOTA", model: "GS300", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "TOYOTA", model: "IS300", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "TOYOTA", model: "CRESTA", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "TOYOTA", model: "LS400", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "TOYOTA", model: "FRS", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "SCION", model: "GT86", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "SCION", model: "GR86", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "TOYOTA", model: "ROCKET BUNNY", fitmentOptions: { mildDrop: "18x10.5 +12", aggressive: "18x10.5 +12", bagged: "18x10.5 +12" } },
  { make: "SCION", model: "TC", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "SCION", model: "SC300 / SC400", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x9 +12" } },

  // HONDA/ACURA
  { make: "HONDA", model: "S2000", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9 +35", bagged: "18x9.5 +22" } },
  { make: "HONDA", model: "CIVIC FA5", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9 +35", bagged: "18x9.5 +22" } },
  { make: "ACURA", model: "TL", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9 +35", bagged: "18x9.5 +22" } },
  { make: "HONDA", model: "CIVIC TYPE R", fitmentOptions: { mildDrop: "18x9 +35", aggressive: "18x9.5 +22", bagged: "18x10.5 +12" } },

  // MITSUBISHI
  { make: "MITSUBISHI", model: "EVO 8", fitmentOptions: { aggressive: "18x9.5 +22", bagged: "18x9 +12" } },
  { make: "MITSUBISHI", model: "EVO 9", fitmentOptions: { aggressive: "18x9.5 +22", bagged: "18x9+12" } },
  { make: "MITSUBISHI", model: "EVO X", fitmentOptions: { aggressive: "18x9.5 +22" } },

  // CHEVROLET
  { make: "CHEVROLET", model: "CORVETTE", fitmentOptions: { mildDrop: "18x8.5 +35 F / 18x9 +35 R", aggressive: "18x9 +35 F / 18x9.5 +22 R" } },

  // FORD
  { make: "FORD", model: "FOCUS", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +38 (ROKU ONLY)" } },
  { make: "FORD", model: "MUSTANG", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x10.5 +12" } },

  // HYUNDAI
  { make: "HYUNDAI", model: "GENESIS COUPE", fitmentOptions: { mildDrop: "18x8.5 +35", aggressive: "18x9.5 +22", bagged: "18x10.5 +12" } },

  // PONTIAC
  { make: "PONTIAC", model: "GTO", fitmentOptions: { mildDrop: "18x9 +35" } },

  // VW
  { make: "VW", model: "MARK VI", fitmentOptions: { mildDrop: "18x8.5 +35" } },
  { make: "VW", model: "MARK VII", fitmentOptions: { mildDrop: "18x8.5 +35" } },
  { make: "VW", model: "", fitmentOptions: { mildDrop: "18x8.5 +35" } },
  { make: "VW", model: "", fitmentOptions: { mildDrop: "18x9.5 +35" } },
  { make: "VW", model: "", fitmentOptions: { mildDrop: "18x8.5 +35" } },
];

export function getVehicleFitment(make: string, model: string): VehicleFitment | undefined {
  const normalizedMake = make.toUpperCase().trim();
  const normalizedModel = model.toUpperCase().trim();

  return vehicleFitmentData.find(
    (v) =>
      v.make.toUpperCase() === normalizedMake &&
      v.model.toUpperCase().includes(normalizedModel)
  );
}

export function getAllMakes(): string[] {
  const makes = new Set(vehicleFitmentData.map(v => v.make));
  return Array.from(makes).sort();
}

export function getModelsByMake(make: string): string[] {
  const normalizedMake = make.toUpperCase().trim();
  return vehicleFitmentData
    .filter(v => v.make.toUpperCase() === normalizedMake)
    .map(v => v.model)
    .filter(m => m.length > 0)
    .sort();
}

export function recommendTireSize(
  make: string,
  model: string,
  fitmentStyle: 'mild' | 'aggressive' | 'bagged' = 'mild'
): string | null {
  const fitment = getVehicleFitment(make, model);

  if (!fitment) {
    return null;
  }

  switch (fitmentStyle) {
    case 'mild':
      return fitment.fitmentOptions.mildDrop || fitment.fitmentOptions.aggressive || null;
    case 'aggressive':
      return fitment.fitmentOptions.aggressive || fitment.fitmentOptions.mildDrop || null;
    case 'bagged':
      return fitment.fitmentOptions.bagged || fitment.fitmentOptions.aggressive || fitment.fitmentOptions.mildDrop || null;
    default:
      return fitment.fitmentOptions.mildDrop || null;
  }
}
