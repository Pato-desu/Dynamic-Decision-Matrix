
export interface Decision {
  id: string;
  name: string;
}

export interface World {
  id:string;
  name: string;
  probability: number;
}

export interface Factor {
  id: string;
  name: string;
  weight: number;
}

export interface Cell {
  decisionId: string;
  worldId: string;
  factorId?: string;
  value: number;
}

export interface Dimensions {
  decisions: Decision[];
  worlds: World[];
  factors: Factor[];
}

export interface AggregatedScore {
    decisionId: string;
    score: number;
}
