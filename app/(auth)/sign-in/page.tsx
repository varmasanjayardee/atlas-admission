import type { Metadata } from "next";
import { EnquiryLogin } from "@/components/auth/enquiry-login";

export const metadata: Metadata = { title: "Sign in" };

/** Returning parents: sign in by the email on their enquiry. New families start at /login. */
export default function SignInPage() {
  return <EnquiryLogin signIn />;
}
