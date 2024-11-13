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

const Home = () => {
  return (
    <>
      <HeaderSection />
      <Navbar />
      <HomeBanner />
      <AppointmentForm />
      <StatsSection />
      <ThriveSection />
      <ProductSection />
      <ClientReview />
      <ChooseUs />
      <Certification />
      <Footer />
    </>
  );
};

export default Home;
