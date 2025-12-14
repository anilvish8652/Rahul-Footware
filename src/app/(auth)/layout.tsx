import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
        <div className="absolute top-8">
            <Link href="/" className="font-headline text-2xl font-semibold tracking-wider text-primary">
                RAHUL FOOTWARE
            </Link>
        </div>
        {children}
    </div>
  );
}
