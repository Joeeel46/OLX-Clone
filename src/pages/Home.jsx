import React from 'react';
import CounterProvider from '../store/CounterProvider.jsx';
import Counter from '../store/Counter.jsx'

import Header from '../components/Header/Header.jsx';
import Banner from '../components/Banner/Banner.jsx';

import Posts from '../components/Posts/Posts.jsx';
import Footer from '../components/Footer/Footer.jsx';

function Home() {
  return (
    <div className="homeParentDiv">
      <Header />
        
      <Banner />
      <Counter/>
      <Posts />
      <Footer />
    </div>
   
  );
}

export default Home;