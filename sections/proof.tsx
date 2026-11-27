import { Frame } from "@/components/frame";

// Made-up company names: this is a demo product.
const teams = ["northwind", "HALCYON", "parallel/", "Kite&Co", "oddbird", "MERIDIAN"];

const stats = [
  { value: "2.1M", label: "Notes synced every day" },
  { value: "38ms", label: "Median sync time" },
  { value: "99.99%", label: "Uptime, last 12 months" },
  { value: "12k+", label: "Teams writing together" },
];

export function Proof() {
  return (
    <>
      <Frame>
        <div className="grid grid-cols-2 items-center sm:grid-cols-3 lg:grid-cols-6">
          {teams.map((team, index) => (
            <div
              key={team}
              className={`flex h-20 items-center justify-center border-line text-[15px] tracking-tight text-ink-3 ${
                index % 2 === 0 ? "border-r" : ""
              } ${index < 4 ? "border-b lg:border-b-0" : ""} sm:border-r lg:last:border-r-0`}
            >
              {team}
            </div>
          ))}
        </div>
      </Frame>

      <Frame>
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`border-line p-6 sm:p-8 ${index % 2 === 0 ? "border-r" : ""} ${
                index < 2 ? "border-b lg:border-b-0" : ""
              } lg:border-r lg:last:border-r-0`}
            >
              <p className="text-3xl font-medium tracking-tight tabular sm:text-4xl">{stat.value}</p>
              <p className="mt-2 text-[11.5px] text-ink-3">{stat.label}</p>
            </div>
          ))}
        </div>
      </Frame>
    </>
  );
}
