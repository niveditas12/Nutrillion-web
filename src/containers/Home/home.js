import React from 'react';
import Navbar from '../../components/Navbar';
import AppointmentForm from '../../components/AppointmentForm';
import StatsSection from '../../components/StatsSection';
import ThriveSection from '../../components/ThriveSection';
import ProductSection from '../../components/ProductSection';
import HeaderSection from '../../components/HeaderSection';
import HomeBanner from '../../components/HomeBanner';
import ClientReview from '../../components/ClientReview';
import ChooseUs from '../../components/ChooseUS';
import Certification from '../../components/Certification';
import Footer from '../../components/Footer';
import PersonalizedSection from '../../components/PersonalizedSection';
import PersonalizedCarausel from '../../components/PersonalizedCarausel';
import PersonalizedNutrition from '../../components/PersonalizedNutrition';
import Explore from '../../components/Explore';

const Home = () => {
  return (
    <>
      <HeaderSection />
      <Navbar />
      <HomeBanner />
      <PersonalizedSection />
      <PersonalizedCarausel />
      <PersonalizedNutrition />
      <Explore />
      <Certification />
      <ClientReview />
      <AppointmentForm />
      {/* <StatsSection /> */}
      {/* <ThriveSection /> */}
      {/* <ProductSection /> */}
      {/* <ClientReview /> */}
      {/* <ChooseUs /> */}
   
      <Footer />
    </>
  );
};

export default Home;
