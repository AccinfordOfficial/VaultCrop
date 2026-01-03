
import HowChitsWork from "@/components/Sections/HowChitsWork";
import ChitsFAQ from "@/components/Sections/ChitsFAQ";
import ChitsCalculator from "@/components/Sections/ChitsCalculator";

const HowChitsWorkPage = () => {
  return (
    <div className="flex flex-col pt-20">
      <HowChitsWork />
      <ChitsCalculator />
      <ChitsFAQ />
    </div>
  );
};

export default HowChitsWorkPage;
