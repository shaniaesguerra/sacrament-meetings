import Link from "next/link";
import NavLinks from "./NavLinks";
import Image from "next/image";
import { Suspense } from "react";
import { auth } from "@/auth";
import SignOutButton from "./SignOutButton";
import { connection } from "next/server";

export default async function Header() {
    await connection();
    const session = await auth();

    return (
        <header className="border-b border-border bg-surface">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                
                <Link
                href="/"
                className="flex items-center gap-3"
                >
                    <div className="h-8 w-8 rounded-lg bg-primary">
                        <Image
                            src="/images/icon.jpeg"
                            alt="Sacrament Meeting Planner Logo"
                            width={40}
                            height={40}
                            className="rounded-md object-cover"
                            />
                    </div>
                    <div>
                        <p className="font-semibold text-foreground">
                        Sacrament Meeting Planner
                        </p>
                    </div>
                </Link>

                <Suspense fallback ={null}>
                    <NavLinks />
                </Suspense>

                <div className="flex items-center gap-3">
                    {session?.user ? (
                        <>
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                                MP
                            </div>
                            <SignOutButton />
                        </>
                    ) : (
                        <Link
                            href="/login"
                            className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-hover"
                        >
                            Sign in
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}
