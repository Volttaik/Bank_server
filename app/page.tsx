export default function Page() {
  return (
    <main className="w-screen h-screen overflow-hidden bg-black">
      <iframe
        src="https://eddy.freehosting.dev"
        className="w-full h-full border-none"
        title="Embedded Website"
        allowFullScreen
      />
    </main>
  );
}
