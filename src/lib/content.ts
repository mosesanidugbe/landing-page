export const nav = [
  ["About","about"],["Opportunities","opportunities"],["Our Farms","farms"],
  ["How It Works","process"],["FAQ","faq"],["Contact","contact"],
] as const;

export const models = {
  own: { name:"Own", label:"LAND ONLY", title:"A place of your own.", description:"Acquire agricultural land independently of farm management. Decide whether, when and how to cultivate it.", includes:["An allocated plot of agricultural land","Freedom to organise your own cultivation","No cultivation management in this model"], image:"/images/field.webp", alt:"Parallel cultivated rows seen from above" },
  grow: { name:"Grow", label:"CULTIVATION ONLY", title:"A season of growing.", description:"Take part in a managed crop cycle without buying land. The focus is on planning and carrying out the work of cultivation.", includes:["A defined crop and growing cycle","Day-to-day cultivation management","No land purchase or ownership transfer"], image:"/images/greenhouse.webp", alt:"Long rows of growing plants inside a greenhouse" },
  both: { name:"Own + Grow", label:"LAND & CULTIVATION", title:"Your land, put to work.", description:"Combine land acquisition with an agreed cultivation programme, so you can own a plot and have the growing work managed for you.", includes:["An allocated plot of agricultural land","A managed crop cycle on your plot","Separate land and cultivation costs"], image:"/images/planting.webp", alt:"Hands planting a seedling in freshly worked soil" },
} as const;
export type Model = keyof typeof models;
export const modelIds = Object.keys(models) as Model[];

export const crops = {
  tomato: { name:"Tomatoes", latin:"Solanum lycopersicum", description:"Vining plants with fruit that ripens in clusters. Trellising, even watering and airflow are all part of the cultivation plan.", image:"/images/tomato.webp", alt:"Ripe red tomatoes on a vine", rate:420000 },
  habanero: { name:"Habanero peppers", latin:"Capsicum chinense", description:"Aromatic, hot peppers that thrive in warmth. Regular scouting helps identify pests and changes in plant condition.", image:"/images/habanero.webp", alt:"A red habanero growing on the plant", rate:480000 },
  sweet: { name:"Sweet peppers", latin:"Capsicum annuum", description:"Mild, crisp peppers that can be harvested green or left to ripen. Consistent moisture supports fruit development.", image:"/images/sweet.webp", alt:"A red sweet bell pepper among its leaves", rate:450000 },
  cucumber: { name:"Cucumbers", latin:"Cucumis sativus", description:"Fast-growing vines that can climb a trellis. Harvest timing and regular picking matter for texture and quality.", image:"/images/cucumber.webp", alt:"A green cucumber hanging from its vine", rate:360000 },
} as const;
export type Crop = keyof typeof crops;
export const cropIds = Object.keys(crops) as Crop[];

export const journey = [
  ["Explore opportunities","Compare land ownership and managed cultivation at your own pace."],
  ["Choose your model","Decide whether you want land, a growing season, or both."],
  ["Discuss the details","Talk through plot size, crop choices, responsibilities and costs."],
  ["Complete onboarding","Review the agreed paperwork and the plan for your plot or crop cycle."],
  ["Follow the farm","Keep up with field notes, milestones and photographs as the season unfolds."],
] as const;

export const questions = [
  ["What does land ownership mean here?","Own and Own + Grow include land acquisition; Grow does not. In a real purchase, a buyer would need to verify title, boundaries, transfer terms and any restrictions independently. TerraVale does not sell land."],
  ["What would farm management cover?","A managed cultivation plan could cover site preparation, planting, irrigation, crop care and harvest coordination. Exact responsibilities, exclusions and timing would need to be agreed in writing."],
  ["What’s the difference between the three models?","Own is land only. Grow is cultivation management without a land purchase. Own + Grow combines land acquisition and management as separate line items."],
  ["Can I choose which crop to grow?","The estimator lets you compare sample crops. In practice the choice would depend on growing conditions, season, water availability and the cultivation plan."],
  ["How would I follow activities on the farm?","A managed programme could share dated field notes, photos and crop milestones. This site illustrates the concept; it does not connect to real farms or monitoring systems."],
  ["How do I get started?","Compare the models and try the estimator. You can also try the enquiry form, which validates your entries in the browser but does not send or store them."],
] as const;
