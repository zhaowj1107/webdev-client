"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import PeopleTable from "../PeopleTable";
import * as client from "../../../client";
import type { User } from "../../../../account/AccountContext";

// §6.4.3.5: GET /api/courses/:cid/users (enrolled users from MongoDB)
export default function CoursePeople() {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "RS101";
  const [users, setUsers] = useState<User[]>([]);
  useEffect(() => {
    client.findUsersForCourse(courseId).then(setUsers).catch(() => setUsers([]));
  }, [courseId]);
  return <PeopleTable users={users} />;
}
