import { DocumentLayout, rootMetadata } from "@/app/document-layout";

export { viewport } from "@/app/document-layout";
export const metadata = rootMetadata("en");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <DocumentLayout locale="en">{children}</DocumentLayout>;
}
