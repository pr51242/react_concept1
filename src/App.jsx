
import ObjectStudnetProps from "./components/ObjectStudnetProps";
import ArrayListProps from "./components/ArrayListProps";
import MyButtonFunctionProps from "./components/MyButtonFunctionProps";
import DisplayStudentNameFunctionProps from "./components/DisplayStudentNameFunctionProps";
import BooleanButtonDisplay from "./components/BooleanButtonDisplay";
import PassinNullProps from "./components/PassinNullProps";

function App() {

  const studentData = [
    {
      id: 1,
      name: "Pratik",
      city: "Pune",
      course: "Full Stack Development"
    },
    {
      id: 2,
      name: "Karan",
      city: "Karad",
      course: "Web Developer"
    },
    {
      id: 3,
      name: "Mansor",
      city: "Karad",
      course: "Web Developer"
    }
  ];

  const techlist = [
    "HTML",
    "CSS",
    "Java",
    "Python",
    "Node.js",
    "Express.js"
  ];

  function showMessage() {
    alert("Welcome to React Function Props!");
  }

  function displayStudents(name) {
    alert("Student Name: " + name);
  }

  return (
    <>
      <h1 className="text-center">Welcome to Concepts</h1>

      {/* Student Cards */}
      <div className="container mt-4">
        <div className="row">
          {studentData.map((student) => (
            <div className="col-md-4 mb-3" key={student.id}>
              <ObjectStudnetProps student={student} />
            </div>
          ))}
        </div>
      </div>

      <hr />

      {/* Technology List */}
      <div className="container mt-4">
        <h2>Technology List</h2>
        <div className="col-md-6">
          <ArrayListProps technologies={techlist} />
        </div>
      </div>

      <hr />

      {/* Button Function */}
      <div className="container mt-4">
        <h2>Welcome on Click</h2>
        <MyButtonFunctionProps />
      </div>

      <hr />

      {/* Function Props */}
      <div className="container mt-4">
        <h2>Display Student Name</h2>

        <div className="row">
          <div className="col-md-3">
            <DisplayStudentNameFunctionProps
              name="Pratik"
              showDetails={displayStudents}
            />
          </div>

          <div className="col-md-3">
            <DisplayStudentNameFunctionProps
              name="Mansor"
              showDetails={displayStudents}
            />
          </div>
        </div>
      </div>

      <hr />

      {/* Boolean Props */}
      <div className="container mt-4">
        <h2>Boolean Props Example</h2>

        <div className="row">
          <div className="col-md-3">
            <BooleanButtonDisplay isActive={true} />
          </div>

          <div className="col-md-3">
            <BooleanButtonDisplay isActive={false} />
          </div>

          {/* Null Props */}
          <div className="col-md-3">
            <PassinNullProps name={null} />
          </div>

        </div>
      </div>
    </>
  );
}

export default App;
