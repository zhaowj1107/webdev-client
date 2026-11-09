"use client";

const hello = () => {
  alert("Hello World!");
};

const lifeIs = (good: string) => {
  alert(`Life is ${good}`);
};

export default function ClickEvent() {
  return (
    <div id="wd-click-event">
      <h2>Click Event</h2>
      <button
        type="button"
        onClick={hello}
        id="wd-onclick-hello"
        className="me-2 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
      >
        Click Hello
      </button>
      <button
        type="button"
        onClick={() => {
          hello();
          lifeIs("Great!");
        }}
        id="wd-onclick-hello-and-life"
        className="rounded bg-neutral-700 px-3 py-1.5 text-sm font-medium text-white"
      >
        Click Hello 2
      </button>
      <hr />
    </div>
  );
}
