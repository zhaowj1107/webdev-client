"use client";
import { Suspense } from "react";
import QuizEditor from "./QuizEditor";

export default function QuizEditorPage() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <QuizEditor />
    </Suspense>
  );
}
