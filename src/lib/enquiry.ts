import {models} from "./content";
export type Enquiry = Record<"name"|"email"|"phone"|"model"|"message",string>;
export function validateEnquiry(values:Enquiry){
  const errors:Partial<Enquiry> = {};
  const {name,email,phone,model,message} = values;
  if(name.trim().length<2 || name.trim().length>100) errors.name="Enter a name between 2 and 100 characters.";
  if(email.trim().length>254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email="Enter an email address such as name@example.com.";
  if(phone.trim() && (!/^\+?[\d ().-]+$/.test(phone.trim()) || !/^\d{7,15}$/.test(phone.replace(/\D/g,"")))) errors.phone="Enter a phone number with 7 to 15 digits, or leave it blank.";
  if(!Object.hasOwn(models,model)) errors.model="Choose a participation model.";
  if(message.trim().length<10 || message.trim().length>1500) errors.message="Enter a message between 10 and 1,500 characters.";
  return errors;
}
