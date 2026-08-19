import Button from "@/components/ui/Button/Button";
import DarkButton from "@/components/ui/Button/DarkButton";

export default function HeroActions() {
    return (
        <div className="mt-10 flex flex-wrap gap-4">
            <DarkButton
                href="#projects"
            >
                View Projects
            </DarkButton>

            <Button
                href="/resume.pdf"
                variant="secondary"
            >
                Download Resume
            </Button>
        </div>
    );
}