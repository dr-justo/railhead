import { Footer, Ledger, Line, Sources, Tale } from "@/components/sections";

export default function Page() {
  return (
    <>
      <main>
        <Tale />
        <Ledger />
        <Line />
        <Sources />
      </main>
      <Footer />
    </>
  );
}
