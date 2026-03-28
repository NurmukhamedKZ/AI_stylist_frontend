import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
const LOCAL_PHOTOS = [
  {
    id: 1,
    url: "https://picsum.photos/seed/alpine/400/560",
    title: "Alpine Sunrise",
  },
  {
    id: 2,
    url: "https://picsum.photos/seed/forest2/400/300",
    title: "Into the Woods",
  },
  {
    id: 3,
    url: "https://picsum.photos/seed/ocean9/400/500",
    title: "Pacific Mood",
  },
  {
    id: 4,
    url: "https://picsum.photos/seed/city44/400/380",
    title: "Night District",
  },
  {
    id: 5,
    url: "https://picsum.photos/seed/desert7/400/620",
    title: "Red Dunes",
  },
  {
    id: 6,
    url: "https://picsum.photos/seed/macro1/400/340",
    title: "Macro World",
  },
  {
    id: 7,
    url: "https://picsum.photos/seed/bloom3/400/480",
    title: "In Bloom",
  },
  {
    id: 8,
    url: "https://picsum.photos/seed/arch11/400/420",
    title: "Concrete Lines",
  },
  {
    id: 9,
    url: "https://picsum.photos/seed/lake55/400/300",
    title: "Still Water",
  },
  {
    id: 10,
    url: "https://picsum.photos/seed/fog22/400/560",
    title: "Morning Fog",
  },
  {
    id: 11,
    url: "https://picsum.photos/seed/cafe8/400/360",
    title: "Corner Café",
  },
  {
    id: 12,
    url: "https://picsum.photos/seed/peaks6/400/500",
    title: "Sharp Peaks",
  },
];
export default function Main() {
  function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
  }
  const [isHover, setIsHover] = useState<number | null>(null);
  return (
    <main className="mt-3">
      <form role="search" onSubmit={handleSubmit}>
        <div className="relative flex items-center font-roboto text-[#747474]">
          <MagnifyingGlassIcon className="absolute left-2.5 w-6 h-6 text-[#888888]" />
          <input
            className="outline-none focus:outline-none w-full border-[0.5px] border-[#888888] py-1 px-3 pl-12 rounded-xl text-xl"
            type="search"
            placeholder="Search..."
          />
        </div>
      </form>
      <div className="columns-2 sm:columns-3 lg:columns-4 xl:columns-5 2xl:columns-6 gap-4 mt-4">
        {LOCAL_PHOTOS.map((photo) => (
          <div
            key={photo.id}
            onMouseEnter={() => setIsHover(photo.id)}
            onMouseLeave={() => setIsHover(null)}
            className="relative group break-inside-avoid mb-4"
          >
            <img
              className={`rounded-3xl ${isHover == photo.id && "brightness-75"}`}
              src={photo.url}
              alt={photo.title}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors rounded-3xl flex gap-3">
              <button className=" absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                Try on
              </button>
              <button className="p-3 bg-red-600 text-white rounded-2xl font-roboto text-lg absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                Save
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
