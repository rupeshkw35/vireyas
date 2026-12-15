import { Banner, TextLink } from "@/components/sections";

export default function NotFound() {
  return (
    <>
      <Banner image="coast" title="Page not found" label="404" />
      <div className="space container">
        <TextLink href="/">Return to Vireya</TextLink>
      </div>
    </>
  );
}
