import Link from "next/link";

export default function AdminHome() {
  return (
    <>
      <p>Dobrodošli / Welcome. (CMS dolazi u sljedećoj fazi / CMS arrives in the next phase.)</p>
      <ul>
        <li><Link href="/admin/settings">Postavke / Settings</Link></li>
      </ul>
    </>
  );
}
