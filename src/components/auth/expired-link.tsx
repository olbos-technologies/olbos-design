import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ExpiredLink() {
  return (
    <div role="alert" className="space-y-4 text-sm">
      <p>This link has expired or was already used.</p>
      <Button className="w-full" asChild>
        <Link href="/forgot-password">Get a new link</Link>
      </Button>
    </div>
  );
}
