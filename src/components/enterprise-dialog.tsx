import { AnimatePresence, motion } from "framer-motion";
import { LockKeyhole, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogPortal, DialogOverlay, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { CONTACT_EMAIL, WAITLIST_PATH } from "@/lib/brand";

export type EnterpriseDialogKind = "access" | "privacy" | "terms";
const legal = {
  privacy: { title: "Privacy Policy", sections: [
    ["Information you provide", "Demo simulations are illustrative. If you join the early-access waitlist, we store the name, email, and audience type you submit so we can contact you about access. Please do not enter sensitive business or personal information into demos."],
    ["Analytics and third parties", "Hosting, analytics, database, and email providers may process technical information, including browser and visit data, under their own privacy policies."],
    ["Your choices", `Avoid entering sensitive business or personal information. For privacy questions or to ask us to delete your waitlist details, contact ${CONTACT_EMAIL}.`],
  ] },
  terms: { title: "Terms of Service", sections: [
    ["Early-access use", "CeoAgent.si is in early access. Demos are illustrative, outputs may use assumptions rather than your live company data, and nothing here is financial, investment, legal, or professional advice. Paid plans are not yet available to purchase through this site."],
    ["Acceptable use and ownership", "Use this site lawfully and do not attempt unauthorized access or interfere with its operation. Using a demo or joining the waitlist does not transfer intellectual property or grant rights to source code or brand."],
    ["Limitations", `Early-access features may change, and the site is provided as-is, subject to applicable law. Support and privacy inquiries: ${CONTACT_EMAIL}.`],
  ] },
};

export function EnterpriseDialog({ kind, onClose }: { kind: EnterpriseDialogKind | null; onClose: () => void }) {
  const content = kind && kind !== "access" ? legal[kind] : null;
  return <Dialog open={Boolean(kind)} onOpenChange={open => { if (!open) onClose(); }}>
    <AnimatePresence>
      {kind && <DialogPortal forceMount>
        <DialogOverlay forceMount asChild><motion.div className="enterprise-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /></DialogOverlay>
        <DialogPrimitive.Content forceMount asChild>
          <motion.div className="enterprise-dialog" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: .98 }} transition={{ duration: .2 }}>
            <DialogClose asChild><Button variant="ghost" size="icon" aria-label="Close dialog" className="absolute right-3 top-3"><X /></Button></DialogClose>
            <LockKeyhole className="mb-5 h-7 w-7 text-gold" />
            <DialogTitle className="pr-8 text-2xl leading-tight">{content?.title ?? "Early access"}</DialogTitle>
            <DialogDescription className="mt-4 leading-relaxed">{content ? "CeoAgent.si · Early access" : "Accounts are opening in stages. Join the waitlist and we will email you when sign-in is available for you."}</DialogDescription>
            {content ? <div className="mt-6 space-y-6">{content.sections.map(([title, text]) => <section key={title}><h3 className="text-sm font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></section>)}</div> : <Button asChild variant="premium" className="mt-7 h-12"><a href={WAITLIST_PATH} onClick={onClose}>Join the waitlist</a></Button>}
          </motion.div>
        </DialogPrimitive.Content>
      </DialogPortal>}
    </AnimatePresence>
  </Dialog>;
}