import Link from "next/link";
import { Button } from "@repo/ui";

export default function AppointmentButton() {
  return (
    <Button
      variant={"primary"}
      size="md"
      className="text-background rounded-sm h-11.5 sm:block! hidden!"
    >
      <Link href="/contact">Contact Us</Link>
    </Button>
  );
}
