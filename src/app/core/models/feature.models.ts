export interface FeatureGroup {
  id: number;
  name: string;
  icon?: string | null;
  order?: number;
}

export interface Feature {
  id: number;
  name: string;
  groupId?: number;
  group?: FeatureGroup;
  icon?: string | null;
  unit?: string | null;
}
