"use client";

import Link from "next/link";
import ClickEvent from "./ClickEvent";
import PassingDataOnEvent from "./PassingDataOnEvent";
import PassingFunctions from "./PassingFunctions";
import CounterBroken from "./CounterBroken";
import Counter from "./Counter";
import BooleanStateVariables from "./BooleanStateVariables";
import StringStateVariables from "./StringStateVariables";
import DateStateVariable from "./DateStateVariable";
import ObjectStateVariable from "./ObjectStateVariable";
import ArrayStateVariable from "./ArrayStateVariable";
import ProfileForm from "./profile/ProfileForm";
import ParentStateComponent from "./ParentStateComponent";
import PropDrilling from "./PropDrilling";
import UrlEncoding from "./UrlEncoding";
import ContextExamples from "./context/ContextExamples";
import ReactContextTodoList from "./context/ReactContextTodoList";
import ContextProfileForm from "./context/ContextProfileForm";
import ZustandExamples from "./zustand/ZustandExamples";
import ZustandProfileForm from "./zustand/ZustandProfileForm";
import ReduxExamples from "./redux/ReduxExamples";
import Effect from "./Effect";

export default function Lab4() {
  const sayHello = (message: string) => {
    alert(message);
  };
  return (
    <div id="wd-lab4" className="flex max-w-3xl flex-col gap-4 p-2">
      <h1>Lab 4: Events, State, and Stores</h1>
      <p>
        Quick links:{" "}
        <Link href="/labs/lab4/url-encoding/query-params?a=5&b=10" id="wd-lab4-query-link">
          5 + 10 (query params)
        </Link>{" "}
        |{" "}
        <Link href="/labs/lab4/url-encoding/path-params/7/8" id="wd-lab4-path-link">
          7 + 8 (path params)
        </Link>{" "}
        |{" "}
        <Link href="/labs/lab4/hooks" id="wd-lab4-hooks-link">
          Custom hooks (§4.7.1)
        </Link>
      </p>
      {/* §4.2 events and local state */}
      <ClickEvent />
      <PassingDataOnEvent />
      <PassingFunctions theFunction={sayHello} message="Hello from Lab 4" />
      <CounterBroken />
      <Counter />
      <BooleanStateVariables />
      <StringStateVariables />
      <DateStateVariable />
      <ObjectStateVariable />
      <ArrayStateVariable />
      <ProfileForm />
      {/* §4.3 sharing state and URLs */}
      <ParentStateComponent />
      <PropDrilling />
      <UrlEncoding />
      {/* §4.4 React Context */}
      <ContextExamples />
      <ReactContextTodoList />
      <ContextProfileForm />
      {/* §4.5 Zustand */}
      <ZustandExamples />
      <ZustandProfileForm />
      {/* §4.6 Redux Toolkit */}
      <ReduxExamples />
      {/* §4.7 useEffect */}
      <Effect />
    </div>
  );
}
