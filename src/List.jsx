import Person from "./Person";
function List({ people }) {
  return (
    <section>
      {people.map((person) => {
        return <Person key={people.id} {...person} />;
      })}
    </section>
  );
}

export default List;
