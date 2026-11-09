import type { ReactNode } from "react";
import { BsGripVertical } from "react-icons/bs";
import ModuleControlButtons from "./ModuleControlButtons";
import {
  useModulesStore,
  type CourseModule,
} from "../../../store/modulesStore";

export default function Module({
  module,
  children,
}: {
  module: CourseModule;
  children?: ReactNode;
}) {
  const updateModule = useModulesStore((state) => state.updateModule);
  return (
    <li className="wd-module mb-5 overflow-hidden border border-neutral-400 p-0 text-xl">
      <div className="wd-title flex items-center justify-between gap-2 bg-neutral-200 p-3 ps-2">
        <span className="flex min-w-0 flex-1 items-center gap-2">
          <BsGripVertical className="shrink-0" />
          {!module.editing && <span>{module.name}</span>}
          {module.editing && (
            <input
              autoFocus
              className="wd-module-name-input w-full max-w-md rounded border border-neutral-300 px-2 py-1 text-base"
              value={module.name}
              onChange={(e) => updateModule({ ...module, name: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === "Enter") updateModule({ ...module, editing: false });
              }}
              onBlur={() => updateModule({ ...module, editing: false })}
            />
          )}
        </span>
        <ModuleControlButtons moduleId={module._id} />
      </div>
      <ul className="wd-lessons m-0 list-none p-0">{children}</ul>
    </li>
  );
}
