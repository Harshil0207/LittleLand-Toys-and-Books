import Hero from "@/components/Hero/Hero";
import HowItWorksHome from "@/components/HowItWorksHome/HowItWorksHome";
import OurCollection from "@/components/OurCollection/OurCollection";
import ParentKnow from "@/components/ParentKnow/ParentKnow";
import ParentsReview from "@/components/ParentsReview/ParentsReview";
import Welcome from "@/components/Welcome/Welcome";
import WhyChoose from "@/components/WhyChoose/WhyChoose";
import WorkProcess from "@/components/WorkProcess/WorkProcess";
import { Helmet, HelmetProvider } from "react-helmet-async";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Home | Little Land Toys</title>
      </Helmet>
      <Hero />
      <Welcome />
      <HowItWorksHome />
      <OurCollection />
      <WhyChoose />
      {/* <WorkProcess /> */}
      <ParentKnow />
      {/* <ParentsReview /> */}
      {/* <Librarian /> */}
    </>
  );
};

export default Home;
