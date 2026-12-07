"use client";
import { useEffect } from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import Lesson from "./Lesson";
import ModulesControls from "./ModulesControls";
import * as client from "../../client";
import { useAccountContext } from "../../../account/AccountContext";
import { isFaculty } from "../../../account/roles";
import {
  useModulesStore,
  type CourseModule,
} from "../../../store/modulesStore";
export default function Modules() {
  const { cid } = useParams();
  const courseId = String(cid);
  const faculty = isFaculty(useAccountContext().currentUser);
  const modules = useModulesStore((state) => state.modules);
  const setModules = useModulesStore((state) => state.setModules);
  const addModule = useModulesStore((state) => state.addModule);
  const deleteModule = useModulesStore((state) => state.deleteModule);
  const updateModule = useModulesStore((state) => state.updateModule);

  // GET /api/courses/:courseId/modules (§5.4.6.1)
  useEffect(() => {
    setModules([]);
    client.findModulesForCourse(courseId).then(setModules).catch(() => {});
  }, [courseId, setModules]);

  const onAddModule = async (name: string) => {
    const created = await client.createModuleForCourse(courseId, { name });
    addModule(created);
  };
  const onRemoveModule = async (moduleId: string) => {
    await client.deleteModule(moduleId);
    deleteModule(moduleId);
  };
  const onUpdateModule = async (module: CourseModule) => {
    updateModule(module);
    const saved = await client.updateModule(module);
    updateModule({ ...saved, editing: false });
  };

  return (
    <div>
      {faculty && <ModulesControls onAddModule={onAddModule} />}
      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules
          .filter((module) => module.course === courseId)
          .map((module) => (
            <Module
              key={module._id}
              module={module}
              onSave={onUpdateModule}
              onDelete={onRemoveModule}
              canEdit={faculty}
            >
              {module.lessons?.map((lesson) => (
                <Lesson key={lesson._id} title={lesson.name} />
              ))}
            </Module>
          ))}
      </ul>
    </div>
  );
}
