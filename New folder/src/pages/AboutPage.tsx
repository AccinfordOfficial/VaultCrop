
import About from "@/components/Sections/About";
import OurValues from "@/components/Sections/OurValues";
import OurTeam from "@/components/Sections/OurTeam";

const AboutPage = () => {
  return (
    <div className="flex flex-col pt-20">
      <About />
      <OurValues />
      {/* <OurTeam /> */}
    </div>
  );
};

export default AboutPage;
