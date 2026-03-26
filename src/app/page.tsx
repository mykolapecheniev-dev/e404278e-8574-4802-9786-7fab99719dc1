"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumSmall"
        sizing="largeSmallSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Flowers",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Billi Studio"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "gradient-bars",
      }}
      title="Billi Flower Studio"
      description="Crafting floral stories with seasonal blooms and artistic soul for your special moments."
      buttons={[
        {
          text: "View Collection",
          href: "#products",
        },
      ]}
      imageSrc="https://pixabay.com/get/g9c6c66a024b4e5aec8fbc899398337daf15ca3e71331f60e8ca4be2ba509d3067344696f037361370aab5d0153eb6f03c3a4186f3cc859399831dd12a89aeaba_1280.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Our Philosophy"
      description={[
        "Billi Flower Studio is born from a love of nature and the artistry of floristry. We source only the freshest seasonal stems to create bespoke arrangements that bring warmth and elegance to your space.",
        "We believe every bouquet tells a unique story, blending organic textures with refined design to turn fleeting moments into memories.",
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Spring Morning",
          price: "$65",
          variant: "Bouquet",
          imageSrc: "https://pixabay.com/get/gdf28de48b27823e6eccae2cb8c8066e6f0d2e6f1194e93f387f81bfc4fcbf470b698d0b5a8761c4bf733d6bf0b8905b2bb8b163b8379aca60e1daf6a7286f9a2_1280.jpg",
        },
        {
          id: "2",
          name: "Golden Hour",
          price: "$85",
          variant: "Deluxe",
          imageSrc: "https://pixabay.com/get/g19d7a877ea0704a4fe22ba649fb29b930247905e0620cb8e00052e20faeaf8ae2a170cfde3e68715fa2be142060fd8a1b39ef533e308eab6d4e3f4941c3bcdde_1280.jpg",
        },
        {
          id: "3",
          name: "Minimalist Bloom",
          price: "$50",
          variant: "Wrapped",
          imageSrc: "https://pixabay.com/get/gd708d768937063cc613a7192e3ef695f3387f910b3c192b8a8ef16e59997c021061e66ad74bf2a010178ed193fccf30b84f9e00e2497fe87170d173f52798f41_1280.jpg",
        },
      ]}
      title="Signature Arrangements"
      description="Curated selections for every occasion."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@sarahj",
          testimonial: "The most beautiful arrangements I've ever seen. Billi brings a special touch to every event.",
          imageSrc: "https://pixabay.com/get/gbeb0921a7b5012e6e381838e4af713daecd768b0bced71cbd760c99398b219e6e199a68a9400f6f6d4bb22393ded80fa63a3f867691da4e6c373a9f348664229_1280.jpg",
        },
        {
          id: "2",
          name: "Michael R.",
          handle: "@miker",
          testimonial: "Top-tier quality and service. My wife was absolutely stunned by the anniversary arrangement.",
          imageSrc: "https://pixabay.com/get/g733dcf1b31df56bead69bcf1692cf789078d9299e2b873640eb897076b4d0e8933fa00727e102a278676c994107b999d12c82ec9e2c67e3420e0203b6d63c953_1280.jpg",
        },
        {
          id: "3",
          name: "Elena P.",
          handle: "@elenap",
          testimonial: "Simply exquisite. The flowers lasted longer than any others I've ordered online.",
          imageSrc: "https://pixabay.com/get/g4fe5aa8bed8f49a9278a7bd584f028750fe2bf6b5a905754cb8a802605558d2196aa095b8ba9a6f90a556928411f691f3ba720174dc23df141da89d37eeb28b7_1280.jpg",
        },
        {
          id: "4",
          name: "David L.",
          handle: "@davidl",
          testimonial: "Fantastic creative vision. I trust them completely for any special occasion.",
          imageSrc: "https://pixabay.com/get/g31d26c3e8999a0d09f3d2b41355e54d9d8e523be1b2d74faef17fd634cd5583f260e38f8717bc7707fc8f537e6f9fae94205e44967b8eb6612c720f78e3cb94a_1280.jpg",
        },
      ]}
      title="Loved by You"
      description="Hear from our happy clients."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      text="Let's create something beautiful together. Reach out for custom orders or event inquiries."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@billi.studio",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      columns={[
        {
          title: "Billi",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Shop",
              href: "#products",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "FAQ",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Billi Flower Studio"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
