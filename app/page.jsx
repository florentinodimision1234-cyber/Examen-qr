import EntradaQR from "@/components/EntradaQR";
import Image from "next/image";
import Link from "next/link";
const entrada = {
  qr_token:       crypto.randomUUID(),
}
const datos =['Morad','2036-01-02']








export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        
        
              {/* E INTENTADO PROCESAR A URL PARA QUE SALIERA JUNTO AL TOKEN AL ESCANEAR EL QR */}

        <EntradaQR token={entrada.qr_token} appUrl={process.env.NEXT_PUBLIC_APP_URL} />
    <section className="panel stack">
      <div className="grid">{datos.map((datos) => <div className="card" key={datos}><strong>{datos}</strong><span className="muted"></span></div>)}</div>
    </section>
<button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
  <h1></h1>
</button>

    </div>
  );
}
