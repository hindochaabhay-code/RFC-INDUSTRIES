import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import '../styles/globals.css';

/**
 * Custom App Component (_app.jsx)
 * 
 * This is the root component that initializes all pages in the Next.js application.
 * It is the ideal place to keep state when navigating between pages, 
 * or to add global layout elements like Navbars and Footers.
 * 
 * @param {Object} props
 * @param {React.Component} props.Component - The active page component to be rendered
 * @param {Object} props.pageProps - Initial props preloaded for the page via getStaticProps/getServerSideProps
 */
function MyApp({ Component, pageProps }) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Global Navigation Bar - Renders on every page */}
      <Navbar />
      
      {/* Main Content Area - flex-grow ensures footer pushes to the bottom if content is short */}
      <main className="flex-grow">
        <Component {...pageProps} />
      </main>

      {/* Global Footer - Renders on every page */}
      <Footer />
    </div>
  );
}

export default MyApp;
