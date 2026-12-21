import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import {
  CoursesPage,
  InstructorsPage,
  BlogPage,
  ContactPage,
  GenericPage,
} from './pages/SecondaryPages';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index-2" element={<HomePage />} />
        <Route path="/index-3" element={<HomePage />} />
        <Route path="/about" element={<GenericPage title="About Ibn Masud Quran Academy" />} />
        <Route path="/courses" element={<CoursesPage style={1} />} />
        <Route path="/courses-2" element={<CoursesPage style={2} />} />
        <Route path="/course-details" element={<GenericPage title="Course Details" />} />
        <Route path="/instructors" element={<InstructorsPage />} />
        <Route path="/instructor-details" element={<GenericPage title="Instructor Details" />} />
        <Route path="/campaigns" element={<GenericPage title="Charity Campaigns" />} />
        <Route path="/campaign-details" element={<GenericPage title="Campaign Details" />} />
        <Route path="/service-details" element={<GenericPage title="Service Details" />} />
        <Route path="/donation" element={<GenericPage title="Support & Donation" />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog-details" element={<GenericPage title="Blog Article Details" />} />
        <Route path="/cart" element={<GenericPage title="Shopping Cart" />} />
        <Route path="/checkout" element={<GenericPage title="Checkout" />} />
        <Route path="/login" element={<GenericPage title="Student Login" />} />
        <Route path="/register" element={<GenericPage title="Join Ibn Masud Quran Academy" />} />
        <Route path="/faq" element={<GenericPage title="Frequently Asked Questions" />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/events" element={<GenericPage title="Upcoming Islamic Events" />} />
        <Route path="/audio-listening" element={<GenericPage title="Holy Quran Audio Listening" />} />
        <Route path="/sehri-iftar" element={<GenericPage title="Sehri & Iftar Schedule" />} />
        <Route path="/quran-hifz" element={<GenericPage title="Structured Quran Hifz Program" />} />
        <Route path="*" element={<GenericPage title="404 - Page Not Found" />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
