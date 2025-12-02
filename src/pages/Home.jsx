import AIAssistant from "../components/AIAssistant";
import FloorMap from "../components/FloorMap";
import "./PageStyles.css";

function Home() {
  function handleSectionSelect(section) {
    console.log("Selected section:", section);
    // Later: navigate to sections
  }

  return (
    <div className="page-container">
      <h1>Welcome to BookHub</h1>
      <p>Your combined Bookshop + Library experience.</p>

      <FloorMap onSectionSelect={handleSectionSelect} />

      <div className="ai-section">
        <AIAssistant />
      </div>
    </div>
  );
}

export default Home;
