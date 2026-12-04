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
        name={student.name}
        bio={student.bio}
        image={student.Image}
      />

    </div>
  );
}

export default App;