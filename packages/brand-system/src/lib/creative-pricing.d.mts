export type CreativePlan<Id extends string> = {
  id: Id;
  name: [string, string];
  description: [string, string];
  price: number;
  normalPrice: number;
};

export const VISUAL_IDENTITY_PLANS: CreativePlan<"standalone" | "bundle">[];
export const INVITATION_PLANS: CreativePlan<"basic" | "standard" | "complete">[];
