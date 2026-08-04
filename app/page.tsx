const routeCode = `export const maxDuration = 5

export function GET() {
  return new Response('Vercel', {
    status: 200,
  })
}`

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-8 px-6 py-12">
      <header className="flex flex-col gap-3">
        <p className="font-mono text-sm font-medium text-primary">Next.js Route Handler</p>
        <h1 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
          A minimal GET endpoint
        </h1>
        <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          This route returns the plain text response <code className="font-mono">Vercel</code> with an HTTP 200 status.
        </p>
      </header>

      <section className="flex flex-col gap-4" aria-labelledby="code-heading">
        <h2 id="code-heading" className="text-lg font-semibold">Route code</h2>
        <pre className="overflow-x-auto rounded-lg bg-code p-5 text-code-foreground">
          <code className="font-mono text-sm leading-6">{routeCode}</code>
        </pre>
      </section>

      <a
        href="/api/vercel"
        className="w-fit rounded-md bg-primary px-4 py-2.5 font-medium text-primary-foreground transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Open the endpoint
      </a>
    </main>
  )
}
