import Link from "next/link";
export default function Navigations() {
    return (
        < >
            <header className="grid grid-cols-2">
                <div className="text-2xl font-bold">Volta.AI Next App</div>
                <nav className="flex gap-4">
                    <Link href="/">Home</Link>
                    <Link href="/about">About</Link>
                    <Link href="/contact">Contact</Link>
                </nav>
            </header>
        </>
    )
}