import PostCardd from "./posts/components/PostCard";



export default function HomePage() {
  return (
    <>
      <main className="min-h-screen bg-slate-100 py-8">
        <div className="mx-auto max-w-2xl space-y-6 px-4">




          <PostCardd />
        </div>
      </main>
    </>
  );
}