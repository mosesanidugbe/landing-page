import {crops,models,type Crop,type Model} from "./content";
export const plot = {min:250,max:5000,step:250,defaultSize:1000} as const;
export const landRate = 1_200_000; // Fictional NGN per 1,000 square metres.
export const defaults = {model:"both",crop:"tomato",area:plot.defaultSize} as const;
export type EstimateInput = {model:Model;crop:Crop|null;area:number};
export function estimate({model,crop,area}:EstimateInput){
  if (!Object.hasOwn(models,model) || !Number.isInteger(area) || area < plot.min || area > plot.max || area % plot.step !== 0) return null;
  if (model !== "own" && (!crop || !Object.hasOwn(crops,crop))) return null;
  const land = model === "grow" ? 0 : landRate * area / 1000;
  const cultivation = model === "own" || !crop ? 0 : crops[crop].rate * area / 1000;
  return {land,cultivation,total:land+cultivation};
}
export const naira = new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0});
