import type { Metadata } from "next";
import { RootDocument, rootMetadata } from "../RootDocument";
import KeystaticApp from "./keystatic";

export const metadata: Metadata = {
  ...rootMetadata,
  title: "Адмінка",
  robots: { index: false, follow: false },
};

export default function KeystaticLayout() {
  return (
    <RootDocument lang="uk">
      <KeystaticApp />
    </RootDocument>
  );
}
