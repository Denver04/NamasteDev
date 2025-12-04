import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";
import ChipsInput from "~/Components/React/ChipsInput";
import TabSwitcher from "~/Components/React/TabSwitcher";
import Accordion from "~/Components/React/Accordian";
import ContactForm from "../Components/React/ContactForm";
import CopyClipboard from "~/Components/React/CopyClipboard";
import CharacterCount from "~/Components/React/CharacterCount";
import TogglePassword from "~/Components/React/TogglePassword";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  // return <ChipsInput />;
  // return <TabSwitcher />;
  // return <Accordion />;
  // return <ContactForm />;
  // return <CopyClipboard />
  // return <CharacterCount />;
  return <TogglePassword />;
}
