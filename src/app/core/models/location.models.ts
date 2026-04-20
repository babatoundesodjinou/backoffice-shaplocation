export interface Country {
  id: number;
  name: string;
  code: string;
}

export interface Department {
  id: number;
  name: string;
  countryId: number;
  country?: Country;
}

export interface Commune {
  id: number;
  name: string;
  departmentId: number;
  department?: Department;
}

export interface Arrondissement {
  id: number;
  name: string;
  communeId: number;
  commune?: Commune;
}

export interface Neighborhood {
  id: number;
  name: string;
  arrondissementId: number;
  arrondissement?: Arrondissement;
}
