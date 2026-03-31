"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="medium"
        background="fluid"
        cardStyle="gradient-radial"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Order Now",
          id: "hero",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Our Promise",
          id: "trust",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
      ]}
      brandName="Authentic Pizza Co."
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Pizza That Melts With Flavor"
      description="Experience affordable luxury in every bite. We've redefined our craft to bring you the best oven-baked taste in town."
      testimonials={[
        {
          name: "Alex R.",
          handle: "@foodie",
          testimonial: "The crust is finally perfect. Simply divine.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/chicken-pizza-with-olive-cheese-tomato-sauce_140725-2498.jpg?_wi=1",
          imageAlt: "luxury pizza close up",
        },
        {
          name: "Sarah J.",
          handle: "@pizza_fan",
          testimonial: "Best value luxury pizza in town. Loved it!",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-pizza-wooden-background_23-2148574221.jpg?_wi=1",
          imageAlt: "best seller pizza slice",
        },
        {
          name: "Mike T.",
          handle: "@pizzalover",
          testimonial: "The toppings are so fresh, best in the city.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-spreading-dough-with-rolling-pin_23-2148296910.jpg?_wi=1",
          imageAlt: "fresh pasta dish",
        },
        {
          name: "Chloe B.",
          handle: "@gourmet_eats",
          testimonial: "Authentic, high-quality, and delicious.",
          rating: 4,
          imageSrc: "http://img.b2bpic.net/free-photo/front-close-view-little-cheese-pizza-round-formed-inside-plate-dark-blue-background_140725-49031.jpg?_wi=1",
          imageAlt: "gourmet thin crust pizza",
        },
        {
          name: "David W.",
          handle: "@food_critic",
          testimonial: "A total transformation! Incredible quality.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-woman-happy-after-shopping_23-2148660676.jpg",
          imageAlt: "happy customer portrait",
        },
      ]}
      buttons={[
        {
          text: "Order Now",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/chicken-pizza-with-olive-cheese-tomato-sauce_140725-2498.jpg?_wi=2"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-woman-happy-after-shopping_23-2148660676.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-eating-pasta-italian-restaurant_1303-24362.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/redhead-woman-eating-some-street-food_23-2148952861.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/cropped-shot-glad-carefree-dark-skinned-female-recreate-cozy-cafeteria-tastes-delicious-exotic-cocktail-smiles-happily-as-being-satisfied-with-everything-has-specific-attractive-appearance_273609-2094.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/flat-lay-pizza-wooden-background_23-2148574221.jpg",
          alt: "Customer 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Fresh Ingredients",
        },
        {
          type: "text",
          text: "Authentic Recipes",
        },
        {
          type: "text",
          text: "Artisan Baked",
        },
        {
          type: "text",
          text: "Locally Sourced",
        },
        {
          type: "text",
          text: "Customer Approved",
        },
      ]}
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Classic Margherita",
          price: "12.99",
          variant: "Best Seller",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-pizza-wooden-background_23-2148574221.jpg?_wi=2",
        },
        {
          id: "p2",
          name: "Truffle Pasta",
          price: "14.99",
          variant: "Premium",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-person-spreading-dough-with-rolling-pin_23-2148296910.jpg?_wi=2",
        },
        {
          id: "p3",
          name: "Pepperoni Feast",
          price: "15.99",
          variant: "Crowd Favorite",
          imageSrc: "http://img.b2bpic.net/free-photo/front-close-view-little-cheese-pizza-round-formed-inside-plate-dark-blue-background_140725-49031.jpg?_wi=2",
        },
      ]}
      title="Our Best Sellers"
      description="Hand-picked favorites crafted for perfection."
    />
  </div>

  <div id="trust" data-section="trust">
      <MediaAbout
      useInvertedBackground={false}
      title="We Listened to You"
      description="Your feedback is our fuel. We've overhauled our kitchen processes to ensure every slice is loaded with cheese, baked to perfection, and delivered exactly as promised."
      buttons={[
        {
          text: "Our Promise",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/front-close-view-little-cheese-pizza-round-formed-inside-plate-dark-blue-background_140725-49031.jpg?_wi=3"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Mark D.",
          date: "2025-01-10",
          title: "Great quality!",
          quote: "The improvement in service is noticeable. Very happy.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-woman-happy-after-shopping_23-2148660676.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-eating-pasta-italian-restaurant_1303-24362.jpg",
          imageAlt: "satisfied patron face",
        },
        {
          id: "t2",
          name: "Linda M.",
          date: "2025-01-12",
          title: "Absolutely delicious",
          quote: "Finally found a pizza spot that cares. Will order again.",
          tag: "Regular",
          avatarSrc: "http://img.b2bpic.net/free-photo/woman-eating-pasta-italian-restaurant_1303-24362.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/redhead-woman-eating-some-street-food_23-2148952861.jpg",
          imageAlt: "happy diner portrait",
        },
        {
          id: "t3",
          name: "Kevin S.",
          date: "2025-01-15",
          title: "Affordable luxury",
          quote: "Perfectly priced and tastes like premium ingredients.",
          tag: "Top Pick",
          avatarSrc: "http://img.b2bpic.net/free-photo/redhead-woman-eating-some-street-food_23-2148952861.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/cropped-shot-glad-carefree-dark-skinned-female-recreate-cozy-cafeteria-tastes-delicious-exotic-cocktail-smiles-happily-as-being-satisfied-with-everything-has-specific-attractive-appearance_273609-2094.jpg",
          imageAlt: "satisfied customer portrait",
        },
        {
          id: "t4",
          name: "Emily P.",
          date: "2025-01-18",
          title: "Quick delivery!",
          quote: "Arrived hot and fresh as promised. Great experience.",
          tag: "Delivered",
          avatarSrc: "http://img.b2bpic.net/free-photo/cropped-shot-glad-carefree-dark-skinned-female-recreate-cozy-cafeteria-tastes-delicious-exotic-cocktail-smiles-happily-as-being-satisfied-with-everything-has-specific-attractive-appearance_273609-2094.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-pizza-dough-with-wooden-board-parmesan-cheese_23-2148753785.jpg?_wi=1",
          imageAlt: "pizza oven fire",
        },
        {
          id: "t5",
          name: "Sam R.",
          date: "2025-01-20",
          title: "My new favorite!",
          quote: "Consistently great flavor every single time.",
          tag: "Regular",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-woman-happy-after-shopping_23-2148660676.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/chicken-pizza-with-olive-cheese-tomato-sauce_140725-2498.jpg?_wi=3",
          imageAlt: "luxury pizza close up",
        },
      ]}
      title="What Our Community Says"
      description="Authentic experiences from our valued guests."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      sideTitle="Frequently Asked Questions"
      sideDescription="Everything you need to know about our ingredients, delivery, and services."
      faqsAnimation="slide-up"
      faqs={[
        {
          id: "q1",
          title: "Do you offer gluten-free crust?",
          content: "Yes, we offer a high-quality gluten-free artisan crust option.",
        },
        {
          id: "q2",
          title: "How long is the delivery time?",
          content: "We aim to get your pizza to your doorstep within 30-45 minutes.",
        },
        {
          id: "q3",
          title: "Can I customize toppings?",
          content: "Absolutely! Build your own masterpiece from our fresh topping selection.",
        },
        {
          id: "q4",
          title: "Are your ingredients organic?",
          content: "We prioritize locally sourced and fresh organic ingredients for all our pizzas.",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/high-angle-pizza-dough-with-wooden-board-parmesan-cheese_23-2148753785.jpg?_wi=2"
      columns={[
        {
          title: "Menu",
          items: [
            {
              label: "Order Now",
              href: "#",
            },
            {
              label: "Specials",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact Us",
              href: "#",
            },
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
