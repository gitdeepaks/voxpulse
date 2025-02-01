import "./App.css";
import NestedCommnets from "./components/NestedCommnets";

import commentsData from "./data/commet.json";

function App() {
  return (
    <div className="">
      <h1>Nested Comments</h1>
      <NestedCommnets
        comments={commentsData}
        onSubmit={(content) => {}}
        onDelete={(content) => {}}
        onUpvote={() => {}}
        onDownvote={() => {}}
      />
    </div>
  );
}

export default App;
