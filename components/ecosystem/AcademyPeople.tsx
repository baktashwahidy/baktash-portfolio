import Image from "next/image";
type Instructor = {
  name: string;
  role: string;
  image: { src: string; alt: string };
};

export function AcademyPeople({
  instructors,
}: {
  instructors: readonly Instructor[];
}) {
  return (
    <section className="faculty">
      <h2 className="display-md">Learn with the IMKON instructors.</h2>
      <ul>
        {instructors.map((person) => (
          <li key={person.name}>
            <Image
              src={person.image.src}
              alt={person.image.alt}
              width={300}
              height={240}
              sizes="(max-width:640px) 42vw, 220px"
            />
            <h3>{person.name}</h3>
            <p>{person.role}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
