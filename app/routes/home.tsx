import { site } from "~/content/site";

export const meta = () => [{ title: `${site.name} · ${site.role}` }, { name: "description", content: site.description }];

export default function Home() {
  return (
    <section>
      <h1>{site.name}</h1>
      <p>{site.role}</p>
    </section>
  );
}
