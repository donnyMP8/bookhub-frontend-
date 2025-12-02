import "./FloorMap.css";

function FloorMap({ onSectionSelect }) {
  return (
    <div className="floor-map">
      <h2>Explore the BookHub Map</h2>

      <div className="sections">
        <button onClick={() => onSectionSelect("fiction")}>Fiction</button>
        <button onClick={() => onSectionSelect("non-fiction")}>Non-Fiction</button>
        <button onClick={() => onSectionSelect("comics")}>Comics</button>
        <button onClick={() => onSectionSelect("study")}>Study Area</button>
        <button onClick={() => onSectionSelect("borrow")}>Borrow Desk</button>
      </div>
    </div>
  );
}

export default FloorMap;
