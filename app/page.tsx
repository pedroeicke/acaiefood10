export default function Home() {
  const profile = {
    name: "Seu Nome",
    handle: "@seuuser",
    bio: "Um textinho curto sobre você/negócio. Troque isso aqui depois.",
    links: [
      { title: "Instagram", url: "https://instagram.com/" },
      { title: "WhatsApp", url: "https://wa.me/55" },
      { title: "Cardápio", url: "https://seusite.com" },
      { title: "Contato", url: "mailto:contato@seusite.com" },
    ],
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <div className="mx-auto flex w-full max-w-md flex-col px-5 pb-12 pt-10">
        <header className="flex flex-col items-center text-center">
          <div className="grid size-20 place-items-center rounded-full bg-gradient-to-br from-fuchsia-500 to-sky-500 text-xl font-semibold text-white shadow-sm">
            {profile.name
              .split(" ")
              .filter(Boolean)
              .slice(0, 2)
              .map((p) => p[0]?.toUpperCase())
              .join("")}
          </div>
          <h1 className="mt-4 text-2xl font-semibold leading-tight tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            {profile.handle}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-700 dark:text-zinc-300">
            {profile.bio}
          </p>
        </header>

        <main className="mt-8 flex flex-col gap-3">
          {profile.links.map((link) => (
            <a
              key={link.title}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-4 text-base font-medium shadow-sm transition hover:-translate-y-[1px] hover:bg-zinc-50 hover:shadow dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
            >
              <span>{link.title}</span>
              <span className="text-zinc-400 transition group-hover:translate-x-0.5 dark:text-zinc-500">
                →
              </span>
            </a>
          ))}
        </main>

        <footer className="mt-10 text-center text-xs text-zinc-500 dark:text-zinc-400">
          Feito com Next.js • Hospede na Vercel e depois você melhora
        </footer>
      </div>
    </div>
  );
}
