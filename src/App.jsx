import ProfileCard from "./Components/ProfileCard";

function App() {

  const student = {
    name: "Mohid Khan",
    bio: "I am learning React and building websites.",
    Image: "./Mohid.png",
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <ProfileCard
        student={student}
      />

    </div>
  );
}

export default App;