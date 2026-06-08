import { BRAND } from "../data";

export function Founders() {
  return (
    <section id="about" className="py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2">
        <div className="relative">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border-4 border-accent/60 bg-gradient-to-br from-primary to-primary/70 shadow-xl">
            <div className="flex h-full flex-col items-center justify-center text-center text-primary-foreground/80">
              <div className="text-6xl font-bold">P + A</div>
              <p className="mt-3 max-w-[16rem] text-xs uppercase tracking-wider text-primary-foreground/60">
                Replace with a friendly photo of Preston &amp; Aidan
              </p>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 hidden h-24 w-24 rounded-2xl bg-accent sm:block" />
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-accent">
            Meet the team
          </p>
          <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            Hi, we're Preston &amp; Aidan.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            We started {BRAND} because we saw too many local businesses overpaying for cookie-cutter
            websites — or struggling for hours trying to build their own. We're here to be your
            dedicated, local tech partners: real people, real phone numbers, real results.
          </p>
          <p className="mt-4 text-muted-foreground">
            When you work with us, you get two Oklahoma neighbors invested in the success of your
            business. That's it. That's the pitch.
          </p>
        </div>
      </div>
    </section>
  );
}
