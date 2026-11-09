import Link from "next/link";
import WindowSizeDemo from "./WindowSizeDemo";
import ToggleDemo from "./ToggleDemo";
import LocalStorageDemo from "./LocalStorageDemo";
import IndependentToggles from "./IndependentToggles";
import HookProfileForm from "./HookProfileForm";

export default function HooksPage() {
  return (
    <div id="wd-lab4-hooks" className="flex flex-col gap-8 p-4">
      <h2>Writing Your Own Hooks</h2>
      <Link href="/labs/lab4" id="wd-back-to-lab4">
        ← Back to Lab 4
      </Link>
      <WindowSizeDemo />
      <ToggleDemo />
      <LocalStorageDemo />
      <IndependentToggles />
      <HookProfileForm />
    </div>
  );
}
