import Student from "./Student";
function FunctionalComponent() {
  return (
    <>
      <h2>React Props</h2>
      <h2>Student List</h2>
      <Student name="Pankaj" course="MERN" />
      <Student name="Rahul" course="Java" />
    </>
  );
}
export default FunctionalComponent;
