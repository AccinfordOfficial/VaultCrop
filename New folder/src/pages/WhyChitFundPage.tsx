
import WhyChitFund from "@/components/Sections/WhyChitFund";
import ChitFundBenefits from "@/components/Sections/ChitFundBenefits";
import ChitFundComparison from "@/components/Sections/ChitFundComparison";

const WhyChitFundPage = () => {
  return (
    <div className="flex flex-col pt-20">
      <WhyChitFund />
      <ChitFundBenefits />
      <ChitFundComparison />
    </div>
  );
};

export default WhyChitFundPage;
