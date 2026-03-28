import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
export default function Main() {
  function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
  }
  return (
    <main className="mt-3">
      <form role="search" onSubmit={handleSubmit}>
        <div className="relative flex items-center font-roboto text-[#747474]">
          <MagnifyingGlassIcon className="absolute left-2.5 w-6 h-6 text-[#B3B3B3]" />
          <input
            className="outline-none focus:outline-none w-full border-[0.5px] border-[#B3B3B3] py-1 px-3 pl-12 rounded-xl text-xl"
            type="search"
            placeholder="Search..."
          />
        </div>
      </form>
    </main>
  );
}
