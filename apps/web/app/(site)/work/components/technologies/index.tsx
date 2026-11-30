
import Image from "next/image";
import { Balloon } from "../../../../../components/shared/balloon-circle/Balloon";
import "./index.css"
type CircleBalloonsProps = {
  balloonCount?: number;
  size?: string;
};

const devicon = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}.svg`;

const techIcons = [
  devicon("react/react-original"),
  devicon("nextjs/nextjs-original"),
  devicon("typescript/typescript-original"),
  devicon("javascript/javascript-original"),
  devicon("nodejs/nodejs-original"),
  devicon("html5/html5-original"),
  devicon("css3/css3-original"),
  devicon("tailwindcss/tailwindcss-original"),
  devicon("mongodb/mongodb-original"),
  devicon("git/git-original"),
  devicon("github/github-original"),
];

export default function CircleBalloons({
  balloonCount = 10,
  size = "w-full max-w-[420px]",
}: CircleBalloonsProps) {
  const balloons = Array.from(
  { length: balloonCount },
  (_, index) => ({
    id: index,
    icon: techIcons[index % techIcons.length] ?? devicon("react/react-original"),
  })
);
  return (
    <div className={`relative mx-auto aspect-square circle-bolloon ${size}`}>
      {/* Outer Circle */}
      <div className="absolute inset-0 rounded-full " />

      {/* Balloons */}
      {balloons.map(({ id, icon }) => {
        const angle = (360 / balloonCount) * id;

        return (
          <div
            key={id}
            className="absolute  inset-0 rotate-(--angle)"
            style={{ "--angle": `${angle}deg` } as React.CSSProperties}
          >
            <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
              <div
                className="animate-float"
                style={{ animationDelay: `${id * 120}ms` }}
              >
                <div className="-rotate-(--angle)">
                  <Balloon>
                    <Image
                      src={icon}
                      alt="Technology icon"
                      width={24}
                      height={24}
                      unoptimized
                      className="h-6 w-6"
                    />
                  </Balloon>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Inner Image Circle */}
      <div className="absolute inset-[17%] overflow-hidden rounded-full border-4 border-black shadow-xl">
        <Image
          src="/eye-4.png"
          height={300}
          width={300}
          alt="Center"
          className="h-[calc(100%+7px)] w-full object-cover"
        />
      </div>
    </div>
  );
}
