import {test} from "node:test";
import assert from "node:assert/strict";
import {estimate,defaults,naira} from "../src/lib/estimate";
import {validateEnquiry} from "../src/lib/enquiry";

test("Own charges for land only, even without a crop",()=>{
  assert.deepEqual(estimate({model:"own",area:1000,crop:null}),{land:1200000,cultivation:0,total:1200000});
});
test("Grow charges only for the selected crop",()=>{
  assert.deepEqual(estimate({model:"grow",area:250,crop:"cucumber"}),{land:0,cultivation:90000,total:90000});
});
test("Own + Grow combines distinct line items in naira",()=>{
  assert.deepEqual(estimate(defaults),{land:1200000,cultivation:420000,total:1620000});
  assert.match(naira.format(1620000),/₦\s?1,620,000/);
});
test("Rates scale to the largest supported plot",()=>{
  assert.deepEqual(estimate({model:"both",area:5000,crop:"habanero"}),{land:6000000,cultivation:2400000,total:8400000});
});
test("Rejects off-step, out-of-range and non-finite areas",()=>{
  for(const area of [0,-250,249,250.01,750.5,1001,5001,NaN,Infinity])assert.equal(estimate({...defaults,area}),null);
});
test("Rejects missing or unrecognised model/crop values",()=>{
  assert.equal(estimate({...defaults,crop:null}),null);
  assert.equal(estimate({...defaults,crop:"unknown" as never}),null);
  assert.equal(estimate({...defaults,model:"__proto__" as never}),null);
});
test("Enquiry validates fictional details without a phone",()=>{
  assert.deepEqual(validateEnquiry({name:"Ada Okafor",email:"ada@example.com",phone:"",model:"own",message:"This is a fictional enquiry."}),{});
});
test("Enquiry returns errors for invalid fields",()=>{
  assert.deepEqual(Object.keys(validateEnquiry({name:"A",email:"oops",phone:"abc",model:"",message:"x"})),["name","email","phone","model","message"]);
});
