export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto max-w-6xl px-5 md:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-mono text-xs text-fog">
            <span className="text-ember">©</span> 2026 BOUBAKEUR ADDA — ALL
            SYSTEMS PENTESTED ETHICALLY
          </div>
          <div className="font-mono text-[10px] text-fog/70 text-center md:text-right leading-relaxed">
            No systems were harmed in the making of this portfolio.
            <br className="hidden md:block" /> All testing performed with
            authorization.
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-line/60 font-mono text-[10px] text-fog/50">
          root@boubakeur:~$ exit — connection closed
        </div>
      </div>
    </footer>
  );
}
