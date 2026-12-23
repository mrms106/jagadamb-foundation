import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Heading from "@/components/motion/Heading";
import Button from "@/components/ui/Button";
import "./JoinMovement.css";

/** The invitation at the end of the Home, About and Projects pages. */
export default function JoinMovement() {
  return (
    <section className="join" aria-labelledby="join-title">
      <div className="wrap join-layout">
        <Heading
          id="join-title"
          text="Seva needs *more hands.*"
          className="title join-title"
        />
        <div className="join-text">
          <p className="text">
            Join Jagdamb Social Foundation in its work for education,
            healthcare, women empowerment, skill development and the
            environment. Your time and support can help strengthen communities.
          </p>
          <Button href="/volunteer" Icon={ArrowRight}>
            Become a volunteer
          </Button>
          <Link href="/csr" className="join-csr">
            Partner with us through CSR
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
