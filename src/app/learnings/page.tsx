import { GradientDivider } from "@/components/shared/GradientDivider";
import { crackedPeople } from "@/data/cracked";

export default function LearningsPage() {
  return (
    <div className="max-w-3xl mt-10 mx-auto px-4 text-center">
      <h1 className="text-3xl font-bold">Smart People i follow</h1>
      <br />
      <GradientDivider />
      <br />
      <div className="flex flex-col text-left">
        {crackedPeople.map(({ name, link, about }) => (
          <div key={name}>
            <h1 className="text-lg font-bold text-green-500">{name}</h1>
            <a className="hover:underline hover:text-blue-500" href={link}>
              {link}
            </a>
            <p>{about}</p>
            <br />
          </div>
        ))}
      </div>
    </div>
  );
}
