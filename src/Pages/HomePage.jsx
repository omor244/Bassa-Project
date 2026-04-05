import FeatureGrid from '@/components/Logo/HomePage/FeatureGrid';
import Hero from '@/components/Logo/HomePage/Hero';
import JourneySection from '@/components/Logo/HomePage/JourneySection';
import LatestNews from '@/components/Logo/HomePage/LatestNews';
import MembershipCTA from '@/components/Logo/HomePage/MembershipCTA';
import MessageSection from '@/components/Logo/HomePage/MessageSection';
import PhotoGallery from '@/components/Logo/HomePage/PhotoGallery';
import WelcomeSection from '@/components/Logo/HomePage/WelcomeSection';
import React from 'react';

const HomePage = () => {
    return (
        <div>
            <Hero />
            <WelcomeSection />
            <FeatureGrid />
            <JourneySection />
            <PhotoGallery />
            <MessageSection />
            <LatestNews />
            <MembershipCTA/>
        </div>
    );
};

export default HomePage;