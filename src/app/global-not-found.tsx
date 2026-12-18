import { DocumentLayout } from "@/app/document-layout";
import { NotFound } from "@/components/site/not-found";
import { messages } from "@/i18n/messages";
import { withBasePath } from "@/lib/paths";

export const metadata = {
  title: messages.en.error.label,
  description: messages.en.error.intro,
  robots: { index: false }
};

// GitHub Pages serves the same /404.html at every unknown URL.
const chooseErrorPage = `{
  const root = ${JSON.stringify(withBasePath("/"))};
  const code = location.pathname.slice(root.length).split("/")[0];
  if (code === "zh" || code === "de") {
    document.documentElement.style.visibility = "hidden";
    location.replace(root + code + "/404/" + location.search + location.hash);
  }
}`;

export default function GlobalNotFound() {
  return (
    <DocumentLayout locale="en" head={<script dangerouslySetInnerHTML={{ __html: chooseErrorPage }} />}>
      <NotFound locale="en" />
    </DocumentLayout>
  );
}
