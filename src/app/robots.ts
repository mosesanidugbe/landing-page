import type {MetadataRoute} from "next";
export default function robots():MetadataRoute.Robots{
  // Public portfolio site: allow crawlers to reach the explicitly fictional content.
  return {rules:{userAgent:"*",allow:"/"}};
}
