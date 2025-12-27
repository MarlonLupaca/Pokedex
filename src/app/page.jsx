export default function Home() {
  return (
    <>
      <header className="border border-white flex items-center justify-center p-8 bg-amber-50 h-[15vh]">
        <h1 className="text-4xl font-bold tracking-widest">
          <span className="text-yellow-400">P</span>
          <span className="text-blue-600">o</span>
          <span className="text-red-600">k</span>
          <span className="text-blue-600">e</span>
          <span className="text-yellow-400">m</span>
          <span className="text-green-500">o</span>
          <span className="text-orange-500">n</span>
          <span className="text-red-600">s</span>
        </h1>
      </header>

      <main className="p-8 bg-amber-50 h-[85vh]">
        <div>
          <input type="text" />
        </div>
      </main>
    </>
  );
}
